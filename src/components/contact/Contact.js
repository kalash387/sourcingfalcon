import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedinIn, FaTwitter, FaCloudUploadAlt, FaCheckCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa';
import { useForm, ValidationError } from '@formspree/react';
import './Contact.css';

// Cloudinary configuration
const CLOUDINARY_CLOUD_NAME = 'duiklljlx';
const CLOUDINARY_UPLOAD_PRESET = 'SourcingFalcon';

const Contact = () => {
  const [formState, handleSubmit] = useForm("mpwpyjwd"); // Formspree form ID
  const [files, setFiles] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploadStatus, setUploadStatus] = useState({ loading: false, urls: [], error: null });
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const fileInputRef = useRef(null);

  const validateForm = () => {
    const errors = {};
    
    if (!contactForm.name.trim()) {
      errors.name = "Name is required";
    }
    
    if (!contactForm.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(contactForm.email)) {
      errors.email = "Email address is invalid";
    }
    
    if (!contactForm.company.trim()) {
      errors.company = "Company name is required";
    }
    
    if (!contactForm.message.trim()) {
      errors.message = "Message is required";
    } else if (contactForm.message.trim().length < 10) {
      errors.message = "Message should be at least 10 characters";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prevState => ({
      ...prevState,
      [name]: value
    }));
    
    // Clear error when user types
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: null
      });
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      // Check file size
      const selectedFiles = Array.from(e.target.files);
      const oversizedFiles = selectedFiles.filter(file => file.size > 10 * 1024 * 1024); // 10MB
      
      if (oversizedFiles.length > 0) {
        setUploadStatus({
          ...uploadStatus,
          error: `${oversizedFiles.length} file(s) exceed the 10MB limit and won't be uploaded`
        });
        
        // Filter out oversized files
        const validFiles = selectedFiles.filter(file => file.size <= 10 * 1024 * 1024);
        if (validFiles.length > 0) {
          setFiles(validFiles);
          uploadFiles(validFiles);
        }
      } else {
        setFiles(selectedFiles);
        uploadFiles(selectedFiles);
      }
    }
  };

  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const uploadFiles = async (filesToUpload) => {
    if (!filesToUpload || filesToUpload.length === 0) return;
    
    setUploadStatus(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const uploadPromises = filesToUpload.map(async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
        formData.append('cloud_name', CLOUDINARY_CLOUD_NAME);
        
        console.log(`Uploading ${file.name}, size: ${(file.size / 1024).toFixed(1)} KB`);
        
        try {
          const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`, {
            method: 'POST',
            body: formData
          });
          
          if (!response.ok) {
            const errorText = await response.text();
            console.error('Upload error response:', errorText);
            throw new Error(`Upload failed with status ${response.status}`);
          }
          
          const data = await response.json();
          
          if (!data.secure_url) {
            throw new Error('Missing secure_url in response');
          }
          
          // Add to uploaded files
          const newFile = {
            name: file.name.split('.').slice(0, -1).join('.') || file.name, // Remove extension if present
            url: data.secure_url,
            size: file.size,
            format: data.format || file.name.split('.').pop()
          };
          
          setUploadedFiles(prev => [...prev, newFile]);
          
          console.log('Upload successful:', data.secure_url);
          return data.secure_url;
        } catch (error) {
          console.error(`Error uploading ${file.name}:`, error);
          throw error;
        }
      });
      
      const results = await Promise.allSettled(uploadPromises);
      
      // Filter successful uploads
      const successfulUploads = results
        .filter(result => result.status === 'fulfilled')
        .map(result => result.value);
      
      // Check if any uploads failed
      const failedUploads = results.filter(result => result.status === 'rejected');
      
      if (failedUploads.length > 0) {
        const errorMessage = `${failedUploads.length} file(s) failed to upload. Please try again.`;
        setUploadStatus(prev => ({ 
          loading: false, 
          urls: [...prev.urls, ...successfulUploads],
          error: errorMessage
        }));
      } else {
        setUploadStatus(prev => ({ 
          loading: false, 
          urls: [...prev.urls, ...successfulUploads],
          error: null
        }));
      }
    } catch (error) {
      console.error('Error in uploadFiles:', error);
      setUploadStatus(prev => ({ 
        loading: false, 
        urls: prev.urls,
        error: 'Upload failed. Please try again.' 
      }));
    }
  };

  const removeUploadedFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    setUploadStatus(prev => ({
      ...prev,
      urls: prev.urls.filter((_, i) => i !== index)
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const isValid = validateForm();
    if (!isValid) {
      return;
    }
    
    try {
      // Submit form with uploaded file URLs to Formspree
      const formData = {
        ...contactForm,
        fileUrls: uploadStatus.urls.length > 0 ? uploadStatus.urls : ['No files uploaded']
      };
      
      console.log('Submitting form to Formspree with data:', formData);
      
      // Submit to Formspree
      handleSubmit(formData);
    } catch (error) {
      console.error('Error in form submission:', error);
      setUploadStatus(prev => ({ 
        ...prev, 
        error: 'Error submitting form. Please try again.'
      }));
    }
  };

  // Reset form when submission succeeds
  if (formState.succeeded) {
    return (
      <section className="contact-section" id="contact">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">Thank You For Your Submission</h2>
            <p className="section-subtitle">
              We have received your RFQ and will respond within 24 hours.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="submission-success"
          >
            <FaCheckCircle size={60} className="success-icon" />
            <h2>Request Received</h2>
            <p>Thank you for your interest in SourcingFalcon. Our team will review your requirements and get back to you within 24 hours.</p>
            <button 
              onClick={() => window.location.reload()}
              className="reset-button"
            >
              Submit Another RFQ
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title-contact">Start Sourcing With Confidence</h2>
          <p className="section-subtitle-contact">
            Upload your drawings today and receive a response within 24 hours. Let's build a smarter, more efficient supply chain together.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Contact Form with Formspree and Cloudinary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="contact-form-container"
          >
            <form onSubmit={handleFormSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contactName">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    name="name"
                    value={contactForm.name}
                    onChange={handleChange}
                    required
                    className={`form-input ${formErrors.name ? 'input-error' : ''}`}
                    placeholder="John Smith"
                  />
                  {formErrors.name && (
                    <div className="error-message">
                      <FaExclamationCircle size={12} />
                      <span>{formErrors.name}</span>
                    </div>
                  )}
                  <ValidationError 
                    prefix="Name" 
                    field="name"
                    errors={formState.errors}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="contactEmail">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contactEmail"
                    name="email"
                    value={contactForm.email}
                    onChange={handleChange}
                    required
                    className={`form-input ${formErrors.email ? 'input-error' : ''}`}
                    placeholder="john@example.com"
                  />
                  {formErrors.email && (
                    <div className="error-message">
                      <FaExclamationCircle size={12} />
                      <span>{formErrors.email}</span>
                    </div>
                  )}
                  <ValidationError 
                    prefix="Email" 
                    field="email"
                    errors={formState.errors}
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contactCompany">
                    Company
                  </label>
                  <input
                    type="text"
                    id="contactCompany"
                    name="company"
                    value={contactForm.company}
                    onChange={handleChange}
                    required
                    className={`form-input ${formErrors.company ? 'input-error' : ''}`}
                    placeholder="Your Company"
                  />
                  {formErrors.company && (
                    <div className="error-message">
                      <FaExclamationCircle size={12} />
                      <span>{formErrors.company}</span>
                    </div>
                  )}
                  <ValidationError 
                    prefix="Company" 
                    field="company"
                    errors={formState.errors}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="contactPhone">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    id="contactPhone"
                    name="phone"
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+1 (123) 456-7890"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="contactMessage">
                  Message
                </label>
                <textarea
                  id="contactMessage"
                  name="message"
                  value={contactForm.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  className={`form-textarea ${formErrors.message ? 'input-error' : ''}`}
                  placeholder="Describe your sourcing needs, required quantities, and specifications..."
                ></textarea>
                {formErrors.message && (
                  <div className="error-message">
                    <FaExclamationCircle size={12} />
                    <span>{formErrors.message}</span>
                  </div>
                )}
                <ValidationError 
                  prefix="Message" 
                  field="message"
                  errors={formState.errors}
                />
              </div>
              
              <div className="form-group file-upload">
                <label className="form-label">
                  Upload Your Drawing Here (Optional)
                </label>
                <button 
                  onClick={openFileDialog}
                  type="button"
                  className="upload-button"
                  disabled={uploadStatus.loading}
                >
                  {uploadStatus.loading ? (
                    <>
                      <FaSpinner size={20} className="spin-icon" /> 
                      Uploading...
                    </>
                  ) : (
                    <>
                      <FaCloudUploadAlt size={20} style={{ marginRight: '8px' }} />
                      Select Files to Upload
                    </>
                  )}
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileInputChange}
                  multiple
                  style={{ display: 'none' }}
                  accept=".pdf,.jpg,.jpeg,.png,.dxf,.dwg,.step,.stp"
                />
                <p className="file-help-text">Max file size: 10MB. Supported formats: PDF, JPG, PNG, DXF, DWG, STEP</p>
                
                {uploadStatus.error && (
                  <div className="upload-error">
                    <FaExclamationCircle size={16} />
                    <span>{uploadStatus.error}</span>
                  </div>
                )}
                
                {uploadedFiles.length > 0 && (
                  <div className="selected-files">
                    <p>Uploaded Files ({uploadedFiles.length}):</p>
                    <ul>
                      {uploadedFiles.map((file, index) => (
                        <li key={index} className="uploaded-file-item">
                          <span className="file-name">
                            {file.name}{file.format ? `.${file.format}` : ''} ({(file.size / 1024).toFixed(1)} KB)
                          </span>
                          <button 
                            type="button"
                            className="remove-file-btn"
                            onClick={() => removeUploadedFile(index)}
                            aria-label="Remove file"
                          >
                            &times;
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              
              <div className="form-submit">
                <button 
                  type="submit" 
                  className="submit-button"
                  disabled={formState.submitting || uploadStatus.loading}
                >
                  {uploadStatus.loading ? 'Uploading Files...' : 
                   formState.submitting ? 'Submitting...' : 'Get Your RFQ For Free'}
                </button>
              </div>
              
              {formState.errors && formState.errors.length > 0 && (
                <div className="form-error">
                  <FaExclamationCircle size={16} />
                  <span>There was an error submitting your request. Please check your information and try again.</span>
                </div>
              )}
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="contact-info"
          >
            <h3 className="contact-info-title">Contact Information</h3>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="contact-item-title">Email</h4>
                  <a href="mailto:info@sourcingfalcon.com" className="contact-link">
                    info@sourcingfalcon.com
                  </a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <FaPhoneAlt size={20} />
                </div>
                <div>
                  <h4 className="contact-item-title">Phone</h4>
                  <a href="tel:+12266008418" className="contact-link">
                  +1 (226)-600-8418
                  </a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="contact-item-title">Headquarters</h4>
                  <p className="contact-address">
                    Toronto, Canada
                  </p>
                </div>
              </div>
            </div>
            
            {/* <div className="social-connect">
              <h4 className="social-title">Connect With Us</h4>
              <div className="social-links">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <FaLinkedinIn size={24} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <FaTwitter size={24} />
                </a>
              </div>
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 
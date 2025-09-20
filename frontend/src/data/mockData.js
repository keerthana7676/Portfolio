// Mock Data - This file contains mock responses for backend API calls
// Remove this file when backend is integrated

export const mockApiResponses = {
  // Contact form submission mock
  contactSubmission: {
    success: true,
    message: "Thank you for your message! I'll get back to you soon.",
    timestamp: new Date().toISOString()
  },

  // Resume download mock
  resumeDownload: {
    success: false,
    message: "Resume file not uploaded yet. Please add your resume file to the public folder.",
    downloadUrl: null
  },

  // Analytics mock (for future use)
  analytics: {
    portfolioViews: 1234,
    resumeDownloads: 89,
    contactMessages: 23
  }
};

// Mock API functions
export const mockApi = {
  submitContactForm: async (formData) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log("Mock: Contact form submitted with data:", formData);
    return mockApiResponses.contactSubmission;
  },

  downloadResume: async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log("Mock: Resume download requested");
    return mockApiResponses.resumeDownload;
  }
};

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// Common function to handle API requests
const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Something went wrong");
    }

    return result;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error.message);
    throw error;
  }
};

// Profile API
export const getProfile = () =>
  apiRequest("/api/profile");

// Skills API
export const getSkills = () =>
  apiRequest("/api/skills");

// Projects APIs
export const getProjects = () =>
  apiRequest("/api/projects");

export const getProjectById = (id) =>
  apiRequest(`/api/projects/${id}`);

// Education API
export const getEducation = () =>
  apiRequest("/api/education");

// Certifications API
export const getCertifications = () =>
  apiRequest("/api/certifications");

// Contact API
export const sendContactMessage = (formData) =>
  apiRequest("/api/contacts", {
    method: "POST",
    body: JSON.stringify(formData),
  });

// Resume download URL
export const getResumeUrl = () =>
  `${API_BASE_URL}/api/resume/download`;

// Utility functions for App component

export const toggleTheme = (setTheme) => {
  setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
};
  
export const handleLogout = (navigate, setTheme) => {
  localStorage.removeItem('jwt'); // Remove JWT token from local storage
  navigate('/login');             // Navigate to login page after logout
  setTheme('light');              // Reset to light theme on logout
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-GB', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
  });
};
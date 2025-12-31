const BACKEND_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export const getImageUrl = (imageUrl) => {
  if (!imageUrl) return '';
  
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl;
  }
  
  if (imageUrl.startsWith('/uploads/')) {
    return `${BACKEND_BASE_URL}${imageUrl}`;
  }
  
  if (imageUrl.startsWith('/')) {
    return `${BACKEND_BASE_URL}${imageUrl}`;
  }
  
  return imageUrl;
};

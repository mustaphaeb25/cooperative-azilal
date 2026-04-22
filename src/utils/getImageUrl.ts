/**
 * Convert relative image paths to full URLs
 * @param imagePath - The image path (can be relative like "/uploads/file.jpg" or absolute URL)
 * @returns Full image URL
 */
export const getImageUrl = (imagePath: string | undefined): string => {
  if (!imagePath) return '';
  
  // If it's already a full URL, return as-is
  if (imagePath.startsWith('http')) return imagePath;
  
  // Get API base URL from environment or use localhost
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  
  // Combine base URL with image path
  return `${apiUrl}${imagePath}`;
};

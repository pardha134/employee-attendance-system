export const formatDate = (date) => {
  return new Date(date).toISOString().split('T')[0];
};

export const getCurrentTime = () => {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

export const calculateWorkHours = (checkIn, checkOut) => {
  const [inHour, inMin] = checkIn.split(':').map(Number);
  const [outHour, outMin] = checkOut.split(':').map(Number);
  return ((outHour * 60 + outMin) - (inHour * 60 + inMin)) / 60;
};

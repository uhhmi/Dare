# Some components or hooks have the quality of an axios instance inside them that they make to manage particular request.
# Aside from the services, no other file should contain the axiosInstance, these are the exceptions:
  
  1. Book.jsx - from components/Book.jsx
  2. CollectBook.jsx - from components/utils/items/BookItems.jsx
  3. useAuth.js  - from hooks/useAuth.js
  4. useRecords.js - from hooks/useRecords.js
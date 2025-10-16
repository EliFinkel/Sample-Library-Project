import React, { createContext, useContext, useState, useEffect } from 'react';
import { addDays, isAfter, differenceInDays } from 'date-fns';

const LibraryContext = createContext();

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
};

// Sample library materials
const initialMaterials = [
  {
    id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '978-0-7432-7356-5',
    callNumber: 'PS3511.I9 G7 2004',
    type: 'Book',
    available: true,
    checkedOutBy: null,
    dueDate: null,
    reservedBy: []
  },
  {
    id: 2,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '978-0-06-112008-4',
    callNumber: 'PS3562.E353 T6 2006',
    type: 'Book',
    available: false,
    checkedOutBy: 'john@example.com',
    dueDate: addDays(new Date(), 10),
    reservedBy: []
  },
  {
    id: 3,
    title: 'The Beatles - Abbey Road',
    author: 'The Beatles',
    isbn: null,
    callNumber: 'M1630.18 B4 A2 1969',
    type: 'CD',
    available: true,
    checkedOutBy: null,
    dueDate: null,
    reservedBy: []
  }
];

export const LibraryProvider = ({ children }) => {
  const [materials, setMaterials] = useState(() => {
    const stored = localStorage.getItem('libraryMaterials');
    try {
      const parsedData = stored ? JSON.parse(stored) : null;
      // If no stored data or empty array, use initial materials
      return (parsedData && parsedData.length > 0) ? parsedData : initialMaterials;
    } catch (error) {
      console.warn('Error parsing stored materials, using initial data:', error);
      return initialMaterials;
    }
  });

  useEffect(() => {
    localStorage.setItem('libraryMaterials', JSON.stringify(materials));
  }, [materials]);

  const searchMaterials = (query) => {
    if (!query) return materials;

    const searchTerm = query.toLowerCase();
    return materials.filter(material =>
      material.title.toLowerCase().includes(searchTerm) ||
      material.author.toLowerCase().includes(searchTerm) ||
      (material.isbn && material.isbn.includes(searchTerm)) ||
      material.callNumber.toLowerCase().includes(searchTerm)
    );
  };

  const checkOutMaterial = (materialId, userEmail) => {
    setMaterials(prev => prev.map(material =>
      material.id === materialId
        ? {
          ...material,
          available: false,
          checkedOutBy: userEmail,
          dueDate: addDays(new Date(), 21)
        }
        : material
    ));
  };

  const returnMaterial = (materialId) => {
    const material = materials.find(m => m.id === materialId);
    if (!material) return null;

    const isLate = material.dueDate && isAfter(new Date(), material.dueDate);
    const lateFee = isLate ? differenceInDays(new Date(), material.dueDate) * 0.5 : 0;

    setMaterials(prev => prev.map(m =>
      m.id === materialId
        ? {
          ...m,
          available: true,
          checkedOutBy: null,
          dueDate: null,
          reservedBy: []
        }
        : m
    ));

    return { isLate, lateFee };
  };

  const renewMaterial = (materialId) => {
    setMaterials(prev => prev.map(material =>
      material.id === materialId && material.reservedBy.length === 0
        ? {
          ...material,
          dueDate: addDays(new Date(), 21)
        }
        : material
    ));
  };

  const reserveMaterial = (materialId, userEmail) => {
    setMaterials(prev => prev.map(material =>
      material.id === materialId
        ? {
          ...material,
          reservedBy: [...material.reservedBy, userEmail]
        }
        : material
    ));
  };

  const cancelReservation = (materialId, userEmail) => {
    setMaterials(prev => prev.map(material =>
      material.id === materialId
        ? {
          ...material,
          reservedBy: material.reservedBy.filter(email => email !== userEmail)
        }
        : material
    ));
  };

  const addMaterial = (materialData) => {
    const newMaterial = {
      ...materialData,
      id: Date.now(),
      available: true,
      checkedOutBy: null,
      dueDate: null,
      reservedBy: []
    };
    setMaterials(prev => [...prev, newMaterial]);
  };

  const updateMaterial = (materialId, updates) => {
    setMaterials(prev => prev.map(material =>
      material.id === materialId ? { ...material, ...updates } : material
    ));
  };

  const deleteMaterial = (materialId) => {
    setMaterials(prev => prev.filter(material => {
      // Remove the material only if it's the one we want to delete AND it's available
      if (material.id === materialId && material.available) {
        return false; // Remove this material
      }
      return true; // Keep all other materials
    }));
  };

  const resetLibrary = () => {
    localStorage.removeItem('libraryMaterials');
    localStorage.removeItem('user');
    localStorage.removeItem('registeredUsers');
    setMaterials([...initialMaterials]); // Create a new array to force re-render
  };

  const forceInitialMaterials = () => {
    setMaterials([...initialMaterials]);
  };

  const value = {
    materials,
    searchMaterials,
    checkOutMaterial,
    returnMaterial,
    renewMaterial,
    reserveMaterial,
    cancelReservation,
    addMaterial,
    updateMaterial,
    deleteMaterial,
    resetLibrary,
    forceInitialMaterials
  };

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
};
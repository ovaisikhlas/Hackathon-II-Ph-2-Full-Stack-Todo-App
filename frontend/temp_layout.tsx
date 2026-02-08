import './globals.css';  
import type { Metadata } from 'next';  
import { ReactNode } from 'react';  
import ClientHeaderWrapper from '../components/ClientHeaderWrapper';  
import dynamic from 'next/dynamic';  
 
// Dynamically import Toaster to avoid SSR issues  
const ToasterWrapper = dynamic(() = {  
  ssr: false,  
  loading: () = 
});  
  
export const metadata: Metadata = {  
  title: 'Todo App - Phase II',  
  description: 'A secure, multi-user todo application with persistent storage',  
};  
 

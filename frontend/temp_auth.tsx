import React, { createContext, useContext, useState, useEffect, ReactNode }  
  
interface User {  
  id: string;  
  email: string;  
  name: string;  
}  
  
interface AuthContextType {  

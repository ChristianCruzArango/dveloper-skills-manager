import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EncryptionService {
  private readonly SECRET_KEY = 'DevSkillsManager2024!@#';

  encrypt(data: string): string {
    try {
      // Simple encryption usando Base64 + XOR con la clave
      const key = this.SECRET_KEY;
      let encrypted = '';

      for (let i = 0; i < data.length; i++) {
        const charCode = data.charCodeAt(i) ^ key.charCodeAt(i % key.length);
        encrypted += String.fromCharCode(charCode);
      }

      // Convertir a Base64 para que sea seguro guardar
      return btoa(encrypted);
    } catch (error) {
      console.error('Error al encriptar:', error);
      return btoa(data); // Fallback: solo Base64
    }
  }

  decrypt(encryptedData: string): string {
    try {
      // Decodificar de Base64
      const decoded = atob(encryptedData);
      const key = this.SECRET_KEY;
      let decrypted = '';

      for (let i = 0; i < decoded.length; i++) {
        const charCode = decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length);
        decrypted += String.fromCharCode(charCode);
      }

      return decrypted;
    } catch (error) {
      console.error('Error al desencriptar:', error);
      try {
        return atob(encryptedData); // Fallback: solo Base64
      } catch {
        return encryptedData;
      }
    }
  }

  encryptObject<T>(obj: T): string {
    const jsonString = JSON.stringify(obj);
    return this.encrypt(jsonString);
  }

  decryptObject<T>(encryptedData: string): T | null {
    try {
      const decryptedString = this.decrypt(encryptedData);
      return JSON.parse(decryptedString) as T;
    } catch (error) {
      console.error('Error al desencriptar objeto:', error);
      return null;
    }
  }
}

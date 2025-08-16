import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

export const uploadImageToStorage = async (file: File): Promise<string> => {
  try {
    const storage = getStorage();
    const storageRef = ref(storage, `images/${file.name}-${Date.now()}`); // Crear referencia única para la imagen
    await uploadBytes(storageRef, file); // Subir la imagen 
    console.log("Imagen subida con éxito");
    const downloadURL = await getDownloadURL(storageRef); // Obtener la URL de descarga
    return downloadURL; // Retornar la URL de la imagen


  } catch (error) {
    console.error("Error uploading image:", error);
    throw new Error("Failed to upload image");
  }
};


import uploadImageCloudinary from "../utils/uploadImageCloudinary.js";

const uploadImageController = async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      throw new Error("No file uploaded");
    }

    const uploadResult = await uploadImageCloudinary(file);

    return res.json({
      message: "upload done",
      data: uploadResult,
      success: true,
      error: false
    });



  } catch (error) {
    return res.status(500).json({
      message: error.message || error,
      error: true,
      success: false
    });
  }
};

export default uploadImageController;
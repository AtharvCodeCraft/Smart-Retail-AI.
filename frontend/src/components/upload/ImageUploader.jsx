import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud } from "lucide-react";
import toast from "react-hot-toast";

import { predictProduct } from "../../services/productService";
import { useProduct } from "../../context/ProductContext";

export default function ImageUploader() {

  const { setPrediction, setLoading, loading } = useProduct();

  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);

  const onDrop = (acceptedFiles) => {

    const selected = acceptedFiles[0];

    if (!selected) return;

    setFile(selected);

    setPreview(URL.createObjectURL(selected));

  };

  const { getRootProps, getInputProps } = useDropzone({

    accept: {

      "image/*": []

    },

    multiple: false,

    onDrop,

  });

  const handlePredict = async () => {

    if (!file) {

      toast.error("Please select an image");

      return;

    }

    try {

      setLoading(true);

      const result = await predictProduct(file);

      setPrediction(result);

      toast.success("Prediction Completed");

    }

    catch (err) {

      toast.error("Prediction Failed");

      console.log(err);

    }

    finally {

      setLoading(false);

    }

  };

  return (

<div className="mt-8 rounded-3xl border border-orange-500/20 bg-white/5 backdrop-blur-xl p-8">

<div
{...getRootProps()}
className="cursor-pointer rounded-2xl border-2 border-dashed border-orange-500/40 p-10 text-center hover:border-orange-500"
>

<input {...getInputProps()} />

<UploadCloud
size={60}
className="mx-auto text-orange-400"
/>

<h2 className="mt-5 text-2xl font-bold">

Drag & Drop Image

</h2>

<p className="mt-2 text-slate-400">

or click to browse

</p>

</div>

{
preview && (

<img
src={preview}
alt="preview"
className="mx-auto mt-8 h-72 rounded-2xl object-cover"
/>

)
}

<button
onClick={handlePredict}
disabled={loading}
className="mt-8 w-full rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 py-4 text-lg font-bold text-white"
>

{
loading
?
"Predicting..."
:
"Predict Product"
}

</button>

</div>

  );

}
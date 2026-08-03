from pathlib import Path

import numpy as np
import tensorflow as tf
from PIL import Image

BASE_DIR = Path(__file__).resolve().parent.parent.parent
MODEL_PATH = BASE_DIR / "models" / "product_classifier.keras"


class ProductClassifier:

    def __init__(self):
        self.model = None

        self.class_names = [
            "TShirts",
            "Trouser",
            "Pullover",
            "Dress",
            "Coat",
            "Sandal",
            "Shirt",
            "Sneaker",
            "Bag",
            "AnkleBoot",
        ]

    def load_model(self):
        if self.model is None:
            self.model = tf.keras.models.load_model(MODEL_PATH)
            print("✅ Product Classification Model Loaded")

    def preprocess(self, image: Image.Image):

        image = image.convert("RGB")
        image = image.resize((128, 128))

        image = np.array(image)

        image = image.astype("float32") / 255.0

        image = np.expand_dims(image, axis=0)

        return image

    def predict(self, image: Image.Image):

        self.load_model()

        processed = self.preprocess(image)

        prediction = self.model.predict(processed, verbose=0)

        predicted_index = int(np.argmax(prediction))

        confidence = float(np.max(prediction))

        return {
            "prediction": self.class_names[predicted_index],
            "confidence": round(confidence * 100, 2),
        }


classifier = ProductClassifier()
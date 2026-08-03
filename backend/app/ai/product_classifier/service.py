import tensorflow as tf
import numpy as np
from PIL import Image

from app.ai.product_classifier.model import MODEL_PATH
from app.ai.product_classifier.labels import PRODUCT_CLASSES
from app.ai.product_classifier.preprocess import preprocess_image


class ProductClassifier:

    def __init__(self):
        self.model = None

    def load_model(self):
        if self.model is None:
            self.model = tf.keras.models.load_model(MODEL_PATH)
            print("✅ Product Classification Model Loaded")

    def predict(self, image: Image.Image):

        self.load_model()

        processed = preprocess_image(image)

        prediction = self.model.predict(processed, verbose=0)

        predicted_index = int(np.argmax(prediction))

        confidence = float(np.max(prediction))

        return {
            "prediction": PRODUCT_CLASSES[predicted_index],
            "confidence": round(confidence * 100, 2),
        }


classifier = ProductClassifier()
import numpy as np
from PIL import Image


def preprocess_image(image: Image.Image):

    image = image.convert("RGB")

    image = image.resize((128, 128))

    image = np.array(image, dtype=np.float32)

    image = image / 255.0

    image = np.expand_dims(image, axis=0)

    return image
from openai import OpenAI
import base64

client = OpenAI()

def extract_ingredients_from_image(image_bytes):

    base64_image = base64.b64encode(image_bytes).decode("utf-8")

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "text",
                        "text": """Extract ALL visible ingredients from this image.

Rules:
- Return ONLY ingredient names
- Use common English names (brinjal → eggplant)
- No explanation
- Output comma separated list
"""
                    },
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:image/jpeg;base64,{base64_image}"
                        },
                    },
                ],
            }
        ],
    )

    return response.choices[0].message.content
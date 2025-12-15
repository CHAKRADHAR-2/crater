import cv2
from ultralytics import YOLO

# Set image path and load the YOLO model.
img_pth = "test/images/aeolis_42_5h_png.rf.364c79a091ea31e1a463ae911754315f.jpg"
model = YOLO("runs/detect/train3/weights/best.pt")
results = model(source=img_pth)

# Load the original image (to ensure we start with a clean version).
img = cv2.imread(img_pth)

# Iterate through each detected bounding box.
for box in results[0].boxes:
    # Process only detections with class 0.
    if int(box.cls) == 0:
        # Extract bounding box coordinates.
        try:
            coords = box.xyxy.cpu().numpy().flatten()
        except AttributeError:
            coords = box.xyxy
        x1, y1, x2, y2 = map(int, coords)

        # Draw the bounding box (using green color).
        cv2.rectangle(img, (x1, y1), (x2, y2), (0, 255, 0), 2)

        # Retrieve the confidence score.
        confidence = box.conf.item() if hasattr(box.conf, "item") else box.conf

        # Prepare the label text with the confidence score.
        label = f"crater {confidence:.2f}"

        # Put the label on the image above the bounding box.
        cv2.putText(img, label, (x1, y1 - 10),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 0), 2)

# Display the resulting image.
cv2.imshow("result", img)
cv2.waitKey(0)

---
order: 4
title: 'Corner Case'
tagline: 'Scans pages with corners missing.'
lead: 'A document scanner, like CamScanner, that doesn’t need to see all four corners.'
color: '#FFFFFF'
tilt: 3
width: 42
steps:
  - name: 'Shrink'
    text: 'Resize the photo to 256 by 256 pixels.'
  - name: 'Mark'
    text: 'A U-Net decides, pixel by pixel, what is document and what isn’t. It never has to count corners.'
  - name: 'Cut'
    text: 'Keep the biggest shape, trace its edge and lift it out of the photo.'
results:
  - value: '0.94'
    label: 'Dice score'
  - value: '0.89'
    label: 'IoU (overlap)'
  - value: '95%'
    label: 'of pixels right'
where: 'My own project, open source'
builtWith: 'PyTorch, MobileNetV2, OpenCV'
code: 'https://github.com/banidprajapati/document-segmentation'
---

Scanner apps like to see all four corners. Real photos have a thumb in the way, or an edge that’s out of frame.

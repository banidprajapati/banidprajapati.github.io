---
order: 1
title: 'HEM-Screen'
tagline: 'Looks for anemia in photos.'
lead: 'Looks at photos of your eyes, palms and nails for signs of anemia.'
color: '#E3D2FF'
tilt: -3
width: 46
steps:
  - name: 'Find it'
    text: 'Faster R-CNN finds the area that matters. A quantized version does it in a smaller package.'
  - name: 'Cut it out'
    text: 'A U-Net separates that area from the rest.'
  - name: 'Decide'
    text: 'A ResNet-based model combines the photos with basic details about the person.'
results:
  - value: '98%'
    label: 'Faster R-CNN'
  - value: '94%'
    label: 'quantized'
  - value: '96%'
    label: 'U-Net'
  - value: '80%'
    label: 'final model'
note: 'Accuracy for each model. It flags signs, it doesn’t replace a blood test.'
where: 'Researched and developed at Vertex Special Technology'
builtWith: 'Faster R-CNN, U-Net, ResNet'
---

Anemia often shows on the outside: the inside of the lower eyelid, the palms and the nails can look pale. I researched and developed HEM-Screen to pick that up from ordinary photos.

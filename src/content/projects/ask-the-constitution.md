---
order: 3
title: 'Ask the constitution'
tagline: 'Nepal’s, in Nepali or English.'
lead: 'Ask a question about Nepal’s constitution and get an answer that names the article.'
color: '#FF6A4D'
tilt: -2
width: 44
radius: '14px 14px min(11cqh, 9cqw) 14px'
steps:
  - name: 'Split'
    text: 'Cut the text up along its own headings and tag each piece with its article number.'
  - name: 'Search'
    text: 'Turn the question into a vector with a multilingual model and pull the five closest pieces from Qdrant.'
  - name: 'Answer'
    text: 'Llama 3 8B answers from those pieces only, and is told to say so when it doesn’t know.'
results:
  - value: '~80%'
    label: 'overall on RAGAS, a test suite for this'
where: 'My own project, open source'
builtWith: 'FastAPI, LlamaIndex, Qdrant, E5, Llama 3 8B'
code: 'https://github.com/banidprajapati/nepal-constitution-RAG'
---

The constitution is long and written for lawyers. This answers a normal question and shows where the answer came from.

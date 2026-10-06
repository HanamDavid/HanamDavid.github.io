---
title: AFDA — Alzheimer's Early Detection from Voice
lang: en
order: 3
kicker: Machine learning · Audio research
summary: A hybrid convolutional–recurrent model that screens four-second voice clips for vocal markers associated with Alzheimer's disease.
role: ML Engineer & Researcher
period: Research project
repo: https://github.com/HanamDavid/AFDA
stack: [Python, TensorFlow, Keras, MFCC, Conv1D, LSTM, Jupyter]
problem: Early signs of Alzheimer's can surface in speech long before a clinical diagnosis, but screening is expensive and depends on specialists.
context: The project worked from DementiaNet, a small public dataset of real recordings, so every modelling decision had to fight overfitting.
diagram: pipeline
decisions:
  - title: MFCC features instead of raw waveforms
    context: With only a few hundred clips, learning features from raw audio would almost certainly memorize noise.
    decision: Each clip is converted into Mel-frequency cepstral coefficients, a compact representation of the spectral envelope of speech.
    consequence: The model gets far fewer inputs and focuses on voice characteristics, at the cost of discarding some phase and fine timing information.
  - title: Conv1D + LSTM hybrid
    context: Vocal markers are both local (timbre, articulation) and temporal (pauses, rhythm).
    decision: Conv1D layers extract local patterns. LSTM layers model how those patterns evolve across the clip.
    consequence: The model captures both scales of signal. It is more expensive to train than either family alone.
  - title: Balanced, segmented dataset
    context: The raw dataset (359 recordings, 131 from patients) was imbalanced and of uneven length.
    decision: Recordings were filtered and segmented into four-second clips, then balanced to 202 samples per class.
    consequence: The classifier cannot win by predicting the majority class. The dataset is smaller, which makes regularization essential.
  - title: Guardrails against overfitting
    context: Small medical datasets reward memorization.
    decision: The model uses Batch Normalization and pooling, and training uses EarlyStopping, ReduceLROnPlateau and ModelCheckpoint on validation metrics.
    consequence: Training stops at the best validation point rather than the best training point.
outcomes:
  - Reported in the repository at 78% validation accuracy and 0.89 validation AUC.
  - The train/validation gap (95% vs 78%) is documented openly as the next problem to solve.
  - Bilingual technical write-ups (English and Spanish) accompany the notebook.
snippets:
  - label: Model sketch
    file: afda_model.py
    lang: python
    code: |
      model = keras.Sequential([
          layers.Input(shape=(frames, n_mfcc)),
          layers.Conv1D(64, 3, activation="relu", padding="same"),
          layers.BatchNormalization(),
          layers.MaxPooling1D(2),
          layers.Conv1D(128, 3, activation="relu", padding="same"),
          layers.BatchNormalization(),
          layers.MaxPooling1D(2),
          layers.LSTM(64),
          layers.Dropout(0.3),
          layers.Dense(1, activation="sigmoid"),
      ])

      callbacks = [
          keras.callbacks.EarlyStopping(monitor="val_auc", mode="max", patience=12),
          keras.callbacks.ReduceLROnPlateau(monitor="val_loss", factor=0.5),
          keras.callbacks.ModelCheckpoint("afda.keras", save_best_only=True),
      ]
---

## A question worth asking carefully

Can a few seconds of someone's voice tell us anything about their cognitive health? The literature suggests it can. AFDA was my attempt to test that idea with honest engineering and modest data.

## The pipeline

Audio is filtered, segmented into four-second windows and converted into MFCC frames. A convolutional front end learns local vocal patterns, and a recurrent layer reads how they unfold over time. The output is a single probability.

## Honest numbers

The repository reports **78% validation accuracy** and a **validation AUC of 0.89**. It also reports a 95% training accuracy, and that gap matters more than either number. It tells us where the model stops generalizing, and therefore where the next iteration should begin: more data, stronger augmentation and speaker-independent splits.

> In medicine, a model's humility is a feature.

This is a research prototype, not a diagnostic tool.

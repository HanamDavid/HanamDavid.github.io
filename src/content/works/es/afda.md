---
title: AFDA — Detección temprana de Alzheimer por la voz
lang: es
order: 3
kicker: Machine learning · Investigación en audio
summary: Un modelo híbrido convolucional–recurrente que analiza clips de voz de cuatro segundos en busca de marcadores vocales asociados al Alzheimer.
role: Ingeniero de ML e investigador
period: Proyecto de investigación
repo: https://github.com/HanamDavid/AFDA
stack: [Python, TensorFlow, Keras, MFCC, Conv1D, LSTM, Jupyter]
problem: Los primeros signos de Alzheimer pueden aparecer en el habla mucho antes de un diagnóstico clínico, pero el tamizaje es costoso y depende de especialistas.
context: El proyecto partió de DementiaNet, un conjunto público y pequeño de grabaciones reales, así que cada decisión de modelado tuvo que combatir el sobreajuste.
diagram: pipeline
decisions:
  - title: Características MFCC en lugar de ondas crudas
    context: Con solo unos cientos de clips, aprender características desde el audio crudo casi con certeza memorizaría ruido.
    decision: Cada clip se convierte en coeficientes cepstrales en frecuencia Mel, una representación compacta de la envolvente espectral del habla.
    consequence: El modelo recibe muchas menos entradas y se concentra en las características de la voz, a costa de descartar parte de la fase y del detalle temporal fino.
  - title: Híbrido Conv1D + LSTM
    context: Los marcadores vocales son locales (timbre, articulación) y también temporales (pausas, ritmo).
    decision: Las capas Conv1D extraen patrones locales y las capas LSTM modelan cómo evolucionan a lo largo del clip.
    consequence: El modelo capta ambas escalas de la señal, aunque entrenarlo es más costoso que usar cualquiera de las dos familias por separado.
  - title: Dataset balanceado y segmentado
    context: El dataset original (359 grabaciones, 131 de pacientes) estaba desbalanceado y tenía duraciones desiguales.
    decision: Las grabaciones se filtraron, se segmentaron en clips de cuatro segundos y se balancearon a 202 muestras por clase.
    consequence: El clasificador no puede ganar prediciendo la clase mayoritaria. El dataset es más pequeño, lo que hace esencial la regularización.
  - title: Barandas contra el sobreajuste
    context: Los datasets médicos pequeños premian la memorización.
    decision: El modelo usa Batch Normalization y pooling, y el entrenamiento usa EarlyStopping, ReduceLROnPlateau y ModelCheckpoint sobre métricas de validación.
    consequence: El entrenamiento se detiene en el mejor punto de validación, no en el mejor de entrenamiento.
outcomes:
  - El repositorio reporta 78% de exactitud y un AUC de 0.89 en validación.
  - La brecha entre entrenamiento y validación (95% vs 78%) se documenta abiertamente como el siguiente problema a resolver.
  - El notebook va acompañado de documentación técnica bilingüe (inglés y español).
snippets:
  - label: Esbozo del modelo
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

## Una pregunta que merece hacerse con cuidado

¿Pueden unos segundos de la voz de alguien decirnos algo sobre su salud cognitiva? La literatura sugiere que sí. AFDA fue mi intento de poner a prueba esa idea con ingeniería honesta y datos modestos.

## El pipeline

El audio se filtra, se segmenta en ventanas de cuatro segundos y se convierte en frames MFCC. Una etapa convolucional aprende patrones vocales locales y una capa recurrente lee cómo se despliegan en el tiempo. La salida es una única probabilidad.

## Números honestos

El repositorio reporta **78% de exactitud en validación** y un **AUC de 0.89**. También reporta 95% de exactitud en entrenamiento, y esa brecha importa más que cualquiera de los dos números. Indica dónde el modelo deja de generalizar y, por tanto, dónde debe empezar la siguiente iteración: más datos, aumentación más fuerte y particiones independientes por hablante.

> En medicina, la humildad de un modelo es una virtud.

Es un prototipo de investigación, no una herramienta diagnóstica.

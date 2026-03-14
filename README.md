# Visor comparativo colonial con OpenLayers

Esta versión está corregida para que funcione como proyecto estático, sin `npm` ni `vite`.

## Opción 1. Abrir directamente
Puede abrir `index.html` en el navegador.

## Opción 2. Visualizarlo desde Visual Studio Code
La forma más cómoda es usar **Live Server**:

1. Abra la carpeta del proyecto en Visual Studio Code.
2. Instale la extensión **Live Server** si no la tiene.
3. Haga clic derecho sobre `index.html`.
4. Elija **Open with Live Server**.

## Opción 3. Servidor local con Python
```bash
python -m http.server 8080
```
Después abra:
```bash
http://localhost:8080/
```

## Observación técnica
La versión anterior dependía de imports modulares de `ol/...`, pensados para `vite`. Esta versión usa OpenLayers por CDN y JavaScript clásico para que el visor se vea sin ese paso adicional.

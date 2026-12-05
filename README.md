# Chase Hudson Perez — Dossiê de pista

Portfólio de página única em React, TypeScript, Vite e Tailwind CSS. O conteúdo de personagem fica em `src/data/characterData.ts`.

O hero usa o retrato em moldura editorial, a marca Red Bull ao lado do nome e o letreiro SplitFlapText “Azul no asfalto”. O fundo Light Cables mantém o movimento ambiente, sem reagir ao cursor. A seção Ficha usa um FlipCard com dados descritos no dossiê.

## Iniciar

```sh
npm install
npm run dev
```

O documento não especifica número de corrida nem ficha numérica de atributos; a interface não inventa esses valores.
# Modelo 3D

O Nissan Skyline GT-R R34 fornecido no arquivo ZIP foi extraido para `public/assets/cars/brians-r34.glb` e aparece ao lado da ficha FlipCard. O viewer usa React Three Fiber e Drei; arraste o carro horizontalmente para ver outros angulos. O giro automatico para com a preferencia do sistema por movimento reduzido.

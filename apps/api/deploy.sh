#!/bin/bash

echo "--- Puxando mudanças ---"
git pull origin main

echo "--- Instalando dependências ---"
bun run install

scho "--- Checando Tipagem ---"
bun run typecheck

echo "--- Rodando deploy ---"
npm run deploy
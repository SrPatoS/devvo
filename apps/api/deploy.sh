#!/bin/bash

echo "--- Puxando mudanças ---"
git pull origin main

scho "--- Checando Tipagem ---"
bun run typecheck

echo "--- Rodando deploy ---"
npm run deploy
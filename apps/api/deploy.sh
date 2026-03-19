#!/bin/bash

echo "--- Stash ---"
git stash

echo "--- Puxando mudanças ---"
git pull origin main

echo "--- Checando Tipagem ---"
bun run typecheck

echo "--- Rodando deploy ---"
npm run deploy
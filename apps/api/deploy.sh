#!/bin/bash

echo "--- Stash ---"
git stash

echo "--- Puxando mudanças ---"
git pull origin main

echo "--- Rodando deploy ---"
npm run deploy
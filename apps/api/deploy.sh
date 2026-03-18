#!/bin/bash

echo "--- Puxando mudanças ---"
git pull origin main

echo "--- Rodando deploy ---"
npm run deploy
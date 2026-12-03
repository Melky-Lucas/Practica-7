#!/bin/sh
# Uso: desde la raíz de tu repo de la Práctica 7 (con todo commiteado):
#   sh aplicar_commits.sh
# Aplica cada patch y crea un commit por feature con TU usuario de git.
for p in patches/*.patch; do
  msg=$(sed -n 's/^Subject: \[PATCH[^]]*\] //p' "$p" | head -1)
  git apply "$p" && git add -A && git commit -m "$msg" || { echo "Fallo en $p"; exit 1; }
done
echo "Listo. Ahora ejecuta 'npm install', commitea el package-lock.json y haz git push"

# AGENTS.md

## Retorno dos use cases

- Use cases expostos por APIs devem declarar `Promise<ApiResponse>` no método `handle` e retornar o envelope `ApiResponse` (`success`, `data`, `message`, `errors` e `meta` quando aplicável).
- Ao padronizar um use case, preservar o contrato das APIs existentes; controllers legados podem adaptar o envelope sem remover campos que clientes antigos usam.
- Use cases internos de filas, jobs e serviços que retornam valores de domínio para outros use cases não devem ser convertidos automaticamente para `ApiResponse`.
- Ao alterar ou criar use cases expostos por APIs, adicionar testes para o retorno de sucesso e para os erros relevantes.

## Verificações

- Não executar checks, typecheck ou lint automaticamente a cada alteração; executá-los somente quando forem solicitados.

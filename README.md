# App

GymPass style App.

## RFs (Requisitos Funcionais)

- [x] Deve ser possível se cadastrar
- [x] Deve ser possível se autenticar
- [x] Deve ser possível obter o perfil de um usuário logado
- [x] Deve ser possível obter o número de check-ins realizados pelo usuário logado
- [x] Deve ser possível o usuário obter seu histórico de check-ins
- [x] Deve ser possível o usuário buscar academias próximas (até 10km)
- [x] Deve ser possível o usuário buscar academias pelo nome
- [x] Deve ser possível o usuário realizar check-in em uma academia
- [x] Deve ser possível validar o check-in de um usuário
- [x] Deve ser possível cadastrar uma academia

## RNs (Regras de negócio)

- [x] O usuário não deve poder se cadastrar com um e-mail duplicado
- [x] O usuário não pode fazer 2 check-ins no mesmo dia
- [x] O usuário não pode fazer check-in se não estiver perto (100m) da academia
- [ ] O check-in só pode ser validado até 20 minutos após criado
- [ ] O check-in só pode ser validado por administradores
- [ ] A academia só pode ser cadastrada por administradores

> A regra de negócio sempre vai estar associado ao Requisito Funcional

## RNFs (Requisitos não-funcionais)

- [x] A senha do usuário precisa estar criptografada
- [x] Os dados da aplicação precisam ser persistidos em um banco PostgreSQL
- [x] Todas listas de dados precisam estar paginadas com 20 itens por página
- [ ] O usuário deve ser identificado por um JWT (JSON Web Token)

## TDD

**Test Driven Development** (Desenvolvimento dirigido a teste) : é uma metodologia de desenvolvimento. TDD é uma metodologia que guia para onde os testes irão caminhar

Basicamente o TDD diz: se você desenvolve o teste para alguma funcionalidades principalmente para regras de negócios, antes da implementação em si da regra de negócio/funcionalidade, o teste por si só, ajuda a validar se a implementação está "Ok" ou não.

- Tudo que é metodologia é opcional.
- Normalmente TDD é implementado em regras de negócios mais complexas.

O TDD tem três etapas/estados:

- 1. Red: quando o teste é feito mais a funcionalidade ainda não foi implementada. Erro no teste (fazer bugar).
- 2. Green: programar o mínimo possível da funcionalidade para o teste passar. Fazer o teste funcionar.
- 3. Refactor: refatorar o código.

> Uma boa prática para trabalhar com datas em testes é usando mocks

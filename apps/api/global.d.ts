import Elysia, { AnyElysia } from "elysia";

declare global {
  type Group = AnyElysia | Elysia;
}

export {};

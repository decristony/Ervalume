import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys, MedusaError } from "@medusajs/framework/utils"
import { z } from "@medusajs/framework/zod"
import { createCustomerGroupsWorkflow, createCustomersWorkflow, linkCustomersToCustomerGroupWorkflow } from "@medusajs/medusa/core-flows"

const body = z.object({ email: z.string().trim().toLowerCase().email().max(200) })
const GRUPO = "Newsletter"

/**
 * Newsletter: o e-mail vira um cliente sem conta no grupo "Newsletter", visível em Clientes > Grupos no painel.
 * Não envia e-mail. A resposta é sempre a mesma, para não revelar quem já está cadastrado.
 */
export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const parsed = body.safeParse(req.body)
  if (!parsed.success) throw new MedusaError(MedusaError.Types.INVALID_DATA, "Informe um e-mail válido.")
  const { email } = parsed.data
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const [{ data: grupos }, { data: clientes }] = await Promise.all([
    query.graph({ entity: "customer_group", fields: ["id"], filters: { name: GRUPO } }),
    query.graph({ entity: "customer", fields: ["id", "groups.id"], filters: { email, has_account: false } }),
  ])
  const grupo = grupos[0]?.id ?? (await createCustomerGroupsWorkflow(req.scope).run({ input: { customersData: [{ name: GRUPO }] } })).result[0].id
  const cliente = clientes[0]
  const id = cliente?.id ?? (await createCustomersWorkflow(req.scope).run({ input: { customersData: [{ email, metadata: { newsletter_em: new Date().toISOString() } }] } })).result[0].id
  if (!cliente?.groups?.some((g) => g?.id === grupo)) await linkCustomersToCustomerGroupWorkflow(req.scope).run({ input: { id: grupo, add: [id] } })
  res.json({ ok: true })
}

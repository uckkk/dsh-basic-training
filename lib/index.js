import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "基础训练";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "basic_training",
    description: "基础训练：按参数返回明确建议。",
    parameters: {"age":{"type":"number","description":"月龄，默认3"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const age = Number(a.age || 3);
  return { output: { age: age + "月龄", plan: ["坐：零食引诱+口令+奖励", "等待：坐定后逐步延长时间", "来：叫名字+回来说'好'+奖励", "随行：牵引绳+靠左+奖励"], note: "基础训练：正强化（零食/表扬），每次5-10分钟短训；口令统一；错误行为忽略而非惩罚。" } };
})(args),
  }));
}

export { apply, inject, name };

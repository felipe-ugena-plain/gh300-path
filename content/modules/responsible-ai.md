# IA responsable con GitHub Copilot

Basado en el módulo oficial **[Responsible AI with GitHub Copilot](https://learn.microsoft.com/training/modules/responsible-ai-with-github-copilot/)** (GitHub Copilot Fundamentals, parte 1), completado con la documentación de [uso responsable de Copilot](https://docs.github.com/en/copilot/responsible-use). Es el dominio **Use GitHub Copilot responsibly (15–20%)**.

Objetivos del módulo oficial:

- entender y aplicar los principios de IA responsable;
- identificar limitaciones y mitigar los riesgos de la IA;
- conocer buenas prácticas para que el código generado cumpla estándares éticos y los requisitos del proyecto;
- entender por qué la transparencia y la responsabilidad generan confianza.

## Qué es la IA responsable

> Fuente: [Learn, unidad 2](https://learn.microsoft.com/training/modules/responsible-ai-with-github-copilot/2-manage-ai-risks)

- **Definición de Learn:** *"Responsible AI is an approach to developing, assessing, and deploying artificial intelligent systems in a safe, trustworthy, and ethical way."*
- Los sistemas de IA son **producto de muchas decisiones humanas**. La IA responsable orienta esas decisiones hacia resultados más beneficiosos y equitativos.
- Significa poner **a las personas y sus objetivos en el centro**, respetando valores como la equidad, la fiabilidad y la transparencia.

### Riesgos y mitigación según Learn

| Riesgo | Mitigación |
|---|---|
| Decisiones **difíciles de interpretar**, lo que reduce la **transparencia y la responsabilidad** | **Marcos de gobierno** sólidos |
| Resultados no deseados y dañinos: **decisiones sesgadas**, **violaciones de privacidad** | **Transparencia** en los procesos de IA |
| | **Supervisión humana** (*human oversight*) |

## Los seis principios de Microsoft y GitHub

> Fuente: [Learn, unidad 3](https://learn.microsoft.com/training/modules/responsible-ai-with-github-copilot/3-six-principles-of-responsible-ai)

Las definiciones literales que usa Learn (memoriza la idea de cada una):

| Principio | Definición en Learn | Detalles que da Learn |
|---|---|---|
| **Fairness** | *AI systems should treat all people fairly* | Evitar impactos distintos en grupos en situación similar (créditos, empleo, medicina). Técnicas: revisar datos de entrenamiento, probar con muestras demográficas equilibradas, *adversarial debiasing*, monitorizar por segmentos, poder anular puntuaciones injustas |
| **Reliability and safety** | *AI systems should perform reliably and safely* | Seguridad = minimizar daño físico, emocional y económico. Fiabilidad = comportarse como se espera, de forma consistente y sin errores ni variabilidad no deseada |
| **Privacy and security** | *AI systems should be secure and respect privacy* | Pedir permiso antes de recoger datos; recoger solo lo necesario; anonimizar (seudonimización, agregación); cifrar en tránsito y en reposo; HSM, *vaults* y *envelope encryption*; rotar y auditar claves |
| **Inclusiveness** | *AI systems should empower everyone and engage people* | Diseñar para todas las personas, comunidades y geografías: lectores de pantalla, subtítulos, control por voz, idiomas y dialectos locales, funcionar con poca conectividad, equipos diversos |
| **Transparency** | *AI systems should be understandable* | Explicar cómo funciona, justificar el diseño, ser honesto sobre capacidades y límites, permitir auditoría (*logging*, informes). Métodos: documentar datos y modelos, interfaces explicativas, *dashboards* de pruebas |
| **Accountability** | *People should be accountable for AI systems* | Los creadores responden de cómo funcionan sus sistemas, los monitorizan y mitigan riesgos. Quien despliega IA *"must take responsibility for their operation"* |

### Cómo aplicarlos a Copilot

Learn no da ejemplos específicos de Copilot; el examen sí los pide. Estas correspondencias salen de GitHub Docs:

| Principio | Ejemplo con Copilot |
|---|---|
| Fairness | Revisar que la lógica generada (scoring, filtros) no discrimine |
| Reliability and safety | Filtros de contenido dañino; tests y revisión antes de desplegar |
| Privacy and security | *Content exclusions*; los datos de Business y Enterprise no se usan para entrenar |
| Inclusiveness | Muchos lenguajes e IDEs, accesibilidad, chat por voz |
| Transparency | *Code referencing* (código público coincidente y su licencia); documentación de limitaciones |
| Accountability | El desarrollador que acepta y mergea el código responde por él |

> Para distinguirlos en un caso práctico:
> - trato desigual a personas → **Fairness**;
> - fallos o daños → **Reliability & safety**;
> - datos sensibles → **Privacy & security**;
> - alguien queda excluido → **Inclusiveness**;
> - no se entiende o no se puede auditar → **Transparency**;
> - quién responde → **Accountability**.

## Limitaciones de la IA generativa en código

> Fuente: [GitHub Docs: uso responsable de Copilot](https://docs.github.com/en/copilot/responsible-use)

- **Alucinaciones:** código o APIs plausibles pero inexistentes.
- **Código inseguro o desactualizado:** patrones vulnerables aprendidos; **fecha de corte** del modelo.
- **Sesgos** heredados de los datos.
- **Coincidencias con código público** con licencia.
- **Alcance limitado:** peor calidad en lenguajes o estructuras poco comunes. El inglés es el idioma principal.
- **No determinismo** y **contexto limitado**.

## Validar y operar de forma responsable

> Fuentes: [GitHub Docs: uso responsable](https://docs.github.com/en/copilot/responsible-use) · [Learn: uso responsable del cloud agent](https://learn.microsoft.com/training/modules/github-copilot-code-agent/5-responsible-use-github-copilot-code-agent-github)

- **Copilot es una herramienta, no un sustituto.** Revisa y prueba todo antes del merge.
- **Prácticas de código seguro:**
  - nada de secretos en el código;
  - prevenir inyecciones;
  - tests, escaneo de propiedad intelectual y de vulnerabilidades.
- **Supervisión humana:** entender el código, revisarlo entre pares y validar con herramientas (linters, *code scanning*).
- **Gobierno en la organización:**
  - *policies*;
  - *content exclusions*;
  - filtro de código público;
  - revisiones obligatorias que no se saltan por usar IA.
- **Feedback:** pulgar abajo en la respuesta o foro de la comunidad.
- **Mantenerse al día:** el servicio y sus riesgos cambian.

## Casos prácticos de uso responsable

> Fuente: [GitHub Docs: uso responsable](https://docs.github.com/en/copilot/responsible-use)

- **Copilot propone registrar el token JWT completo para depurar:**
  - rechaza o modifica la sugerencia;
  - registra solo identificadores no sensibles;
  - revisa con seguridad. **Privacy and security**.
- **Datos personales reales en fixtures o tests generados:** sustitúyelos por **datos sintéticos**.
- **Explicar los límites a personas no técnicas:** Copilot **acelera**, pero **puede equivocarse**. Todo pasa por **revisión y tests**, y las **personas siguen siendo responsables**.
- **Los filtros de contenido** buscan lenguaje dañino (odio, contenido sexual...). **No corrigen errores lógicos ni de estilo.**

## Trampas típicas del examen

- Las tres mitigaciones de Learn: **gobierno, transparencia y supervisión humana**.
- *"People should be accountable"*: la responsabilidad **nunca** es "del modelo" ni "de nadie".
- **Inclusiveness ≠ Fairness**: excluir a alguien (accesibilidad, idioma) frente a tratarle de forma desigual.
- **Transparency** incluye **poder auditar** (logs, informes), no solo "explicar".
- Cifrar en tránsito y en reposo y minimizar datos → **Privacy and security**.

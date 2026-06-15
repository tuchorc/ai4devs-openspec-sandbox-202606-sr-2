# Openspec install

## Openspec version

```bash
ai4devs-openspec-sandbox-202606-sr-2 % openspec --version      
1.4.1
```

## Openspec file listing

```bash
ai4devs-openspec-sandbox-202606-sr-2 % ls -la
total 8
drwxr-xr-x@  7 tuchorc  staff   224 Jun 14 15:36 .
drwxr-xr-x   7 tuchorc  staff   224 Jun 14 15:32 ..
drwxr-xr-x   4 tuchorc  staff   128 Jun 14 15:36 .claude
drwxr-xr-x   4 tuchorc  staff   128 Jun 14 15:36 .gemini
drwxr-xr-x@ 11 tuchorc  staff   352 Jun 14 15:32 .git
-rw-r--r--@  1 tuchorc  staff  2980 Jun 14 15:32 README.md
drwxr-xr-x   5 tuchorc  staff   160 Jun 14 15:36 openspec

ai4devs-openspec-sandbox-202606-sr-2 % ls -R openspec/
changes		config.yaml	specs

openspec//changes:
archive

openspec//changes/archive:

openspec//specs:
````

# Repaso de los 3 pilares

## *Micro-tarea:*

Función que detecte si un string es un palíndromo

## Pilar 1
**Herramienta: ¿Cuál eliges? ¿Por qué esta y no otra?**

Chat con IDE. Es una tarea que agrega una simple funcíon, modifica un único archivo. No hay necesidad de hacerlo desde el cli, ni con un modelo complejo.

## Pilar 2
**Contexto: ¿Qué información estás aportando? (lenguaje, framework, restricciones, ejemplos…) ¿Hay algo del contexto que has decidido omitir conscientemente?**

La informé la tecnología a utilizar, la imposibilidad de utilizar libraries externas, la firma del método a crear, el funcionamiento base  y reglas a considerar para lograr el resultado correcto.

Al volver a repasar todo, olvidé incluir ciertos ejemplos pero que no hicieron falta dada la simplicidad de la tarea.

No puedo decir que omití algo de forma consciente.

## Pilar 3
**Prompt: ¿Cómo lo estructuras? (estilo, formato de salida, ejemplos…) Pega aquí el prompt final que vas a lanzar.**

* Primero defino la tecnología.
* Luego la tarea a realizar
* Firma del método: `isPalindrome(word: string): boolean`
* Finalmente ciertas criterios a considerar para la validez del palindromo

### PROMPT

```text
You are working in a pure Typescript project, without dependencies. 

Implement a function that receives a word (string) as an input and returns tru if the word is a palindrome, otherwise false: isPalindrome(word: string): boolean

- ignore start and ending spaces
- acents and special characters should be converted into the base character
- more than one word will immediatelly return false
```

**Resultado: ¿Funcionó a la primera o tuviste que iterar? Una mejora que harías si volvieras a hacerlo.**

Funcionó a la primera. 

No se me ocurren mejoras dado que es bastante acotada la función. Tal vez alguna verificación adicional sobre el tipo de dato, alguna especifiación en caso de respuesta negativa como "Más de una palabra", "No es palíndromo", o algún archivo con tessts.

# Observaciones de exploración

1. Me da la sensación de que hay varios lugares para definir el tech stack: AGENTS.md,  openspec config.yml, en este caso el prompt. En especial entre AGENTS y openspec, dónde se debería definir el Project overview/domain; TEch stack y versiones? En ambos lugares o si está presente AGENTS esta contemplado para openspec?
1. La inicialización genera un directorio con los comandos de openspec, otro con las skills por cada agente configurado. En mi caso di de alta gemini y claude. Los archivos de skills son idénticos, los de comandos difieren en la extension y formato markdown (claude) vs toml (gemini).
1. La inicializacióntambien genera el archivo de configuracion config.yml y directorios donde poner la documentación final consolidada (`spec` - análogo a main branch), los cambios/propuestas en proceso (`changes` - análogo a branches de main) y los cambios aplicados a main (`changes/archive` - análogo al history post merge) archivados

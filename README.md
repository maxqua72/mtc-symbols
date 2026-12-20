# MindTheCheck chess symbols

![Preview](preview.png)

Chess annotation symbols (PGN NAGs) as single-stroke SVG drawings, readable from 12 px to print.
They take the color of the text around them.

- `symbols.json`: the source. For each symbol: `nag` is the PGN code to write, `also` the codes with the same
  meaning to accept when reading, `width` the box width (the height is always 16), `d` the path, `name` the meaning.
- `svg/`: one file per symbol, written from `symbols.json` by `node build.mjs`

`!`, `?`, `!!`, `??`, `!?` and `?!` are not included: they are plain text.

## License

[CC BY-SA 4.0](LICENSE.md). You may use and modify the symbols, also commercially, if you give credit
and share modified versions under the same license. Suggested credit:

> Chess symbols by Massimo Quagliani ([MindTheCheck](https://www.mindthecheck.com)), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

If you changed the symbols, say so.

---

## In italiano

Simboli di annotazione degli scacchi (NAG del PGN) disegnati a tratto unico, leggibili da 12 px alla stampa.
Prendono il colore del testo.

- `symbols.json`: la fonte. Per ogni simbolo: `nag` è il codice PGN da scrivere, `also` i codici dello stesso
  significato da accettare in lettura, `width` la larghezza del riquadro (l'altezza è sempre 16), `d` il tracciato,
  `name` il significato.
- `svg/`: un file per simbolo, scritto da `symbols.json` con `node build.mjs`

`!`, `?`, `!!`, `??`, `!?` e `?!` non ci sono: sono testo.

Licenza [CC BY-SA 4.0](LICENSE.md): puoi usarli e modificarli, anche per scopi commerciali, se citi l'autore e
distribuisci le versioni modificate con la stessa licenza. Citazione consigliata:

> Simboli degli scacchi di Massimo Quagliani ([MindTheCheck](https://www.mindthecheck.com)), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

Se li hai modificati, indicalo.

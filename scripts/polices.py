#!/usr/bin/env python3
"""Fabrique les polices du site, au plus léger, à partir des polices complètes.

Rien ne change à l'œil : ce sont les mêmes dessins et les mêmes chasses. On
retire seulement ce qui ne sert jamais — les alphabets étrangers et les
graisses inutilisées — et on ajoute les signes qui manquaient (flèches, ≈, −,
espaces insécables), que le navigateur allait chercher dans une autre police.

Préparer les sources, une seule fois, dans un dossier à part :

    npm pack inter-ui@4.1.1 source-serif@4.5.1
    mkdir inter serif
    tar xzf inter-ui-4.1.1.tgz -C inter
    tar xzf source-serif-4.5.1.tgz -C serif
    pip install fonttools brotli

Puis, depuis la racine du site :

    python3 scripts/polices.py <dossier-des-sources>

Les polices sont sous licence SIL OFL ; les licences sont dans public/fonts/.
"""
import io
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

RACINE = Path(__file__).resolve().parent.parent
FONTS = RACINE / "public" / "fonts"
TTF = RACINE / "scripts" / "polices"   # versions lues par les images de partage

FRANCAIS = (
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    " àâäéèêëîïôöùûüÿçœæÀÂÄÉÈÊËÎÏÔÖÙÛÜŸÇŒÆ"
    ".,;:!?'’\"“”«»()[]–—-…·•/&%+×=°€$"
)
# Espaces insécables, trait d'union insécable, flèches et signes de calcul.
SIGNES = "\u00a0\u202f\u2010\u2011−≈≥≤±©®™←→↑↓↗²³½µ§<>{}|\\@#*^_`~‘₿£"
VOISINS = "áÁíÍóÓúÚñÑãõåÅøØßìòłŁšŠčČžŽćń¿¡"   # noms propres européens

TRAITS = ["kern", "liga", "calt", "clig", "ccmp", "locl", "mark", "mkmk"]


def reduire(source, texte, traits, axes=None):
    """Garde ces caractères, puis borne les axes. Rend la police en mémoire."""
    f = TTFont(source)
    s = subset.Subsetter(subset.Options(
        layout_features=traits, name_IDs="*", name_legacy=True,
        name_languages="*", notdef_outline=False, recalc_bounds=True,
    ))
    s.populate(text=texte)
    s.subset(f)
    tampon = io.BytesIO()
    f.save(tampon)
    tampon.seek(0)
    f = TTFont(tampon)
    return instancer.instantiateVariableFont(f, axes) if axes else f


def renommer(f, famille):
    """Une version modifiée ne garde pas le nom d'origine (licence OFL). C'est
    aussi ce nom que lisent les images de partage : font-family="Titres"."""
    for n in list(f["name"].names):
        if n.nameID in (1, 3, 4, 6, 16):
            n.string = famille
        elif n.nameID in (17, 21, 22, 25):
            f["name"].names.remove(n)
    return f


def ecrire(f, chemin, woff2=True):
    f.flavor = "woff2" if woff2 else None
    f.save(chemin)
    print(f"{chemin.relative_to(RACINE)} — {chemin.stat().st_size / 1024:.1f} Ko")


def lettres(motif, fichier="src/site.ts"):
    """Le texte écrit dans site.ts, pour ne garder que ses lettres."""
    m = re.search(motif, (RACINE / fichier).read_text(encoding="utf8"))
    return m.group(1) if m else ""


def plage(texte):
    return ", ".join(f"U+{ord(c):X}" for c in sorted(set(texte)) if not c.isspace())


if __name__ == "__main__":
    src = Path(sys.argv[1])

    # Le texte courant : Inter, de 400 à 700, taille optique du texte.
    texte = reduire(src / "inter/package/variable/InterVariable.woff2",
                    FRANCAIS + SIGNES + VOISINS, TRAITS + ["tnum"],
                    dict(opsz=14, wght=(400, 400, 700)))
    ecrire(renommer(texte, "Texte"), FONTS / "texte.woff2")

    # Les titres : Source Serif 4, de 400 à 600, toutes les tailles optiques.
    titre = reduire(src / "serif/package/VAR/SourceSerif4Variable-Roman.ttf",
                    FRANCAIS + "\u00a0\u202f\u2010\u2011−≈≥±©←→↗", TRAITS,
                    dict(wght=(400, 400, 600)))
    renommer(titre, "Titres")
    ecrire(titre, FONTS / "titre.woff2")
    ecrire(titre, TTF / "titre.ttf", woff2=False)

    # L'italique de l'accroche et la signature ne servent qu'à un mot chacun :
    # un petit fichier porte leurs seules lettres. Si le mot change, le
    # navigateur prend les lettres manquantes dans le fichier complet.
    mot = lettres(r"<em>(.+?)</em>")
    ecrire(reduire(FONTS / "titre-italic.woff2", mot, TRAITS),
           FONTS / "titre-italic-mot.woff2")
    print("   unicode-range :", plage(mot))

    nom = lettres(r"signature: '(.+?)'")
    ecrire(reduire(FONTS / "signature-great-vibes.woff2", nom, ["*"]),
           FONTS / "signature-mot.woff2")
    print("   unicode-range :", plage(nom))

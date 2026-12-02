"""Séries d'exercices corrigés. Chaque série a sa page, et son carrousel TikTok (carousels/make.js) renvoie ici pour la correction."""
from h import DUO, T, TDO, WARN, TIP, NOTE, esc


def EX(enonce, entree, sortie, correction):
    """Un exercice : énoncé, exemple d'exécution, puis la correction repliée."""
    run = ''.join('<span class="in">%s</span>\n' % esc(l, quote=False) for l in entree) + esc('\n'.join(sortie), quote=False)
    return ('<div class="enonce">%s</div>'
            '<figure class="run"><figcaption>Exemple d\'exécution</figcaption><pre>%s</pre></figure>'
            '<details class="sol"><summary>Voir la correction</summary><div>%s</div></details>') % (enonce, run, correction)


SERIE_POUR = {
    'slug': 'exercices/serie-boucle-pour',
    'short': 'Série : boucle Pour',
    'kind': 'Exercices corrigés',
    'h1': "Série d'exercices corrigés : la boucle Pour",
    'title': 'Exercices corrigés boucle Pour (for) | Bac info',
    'desc': "6 exercices corrigés sur la boucle Pour, du plus facile au plus difficile : algorithme, TDO et Python pour chaque exercice. Bac Sciences Tunisie.",
    'lead': "Six exercices sur la <strong>boucle Pour</strong>, classés du plus facile au plus difficile. Pour chacun : l'énoncé, un exemple d'exécution, puis la correction complète (algorithme, TDO et Python). Cherche d'abord seul, sur papier, avant d'ouvrir la correction : c'est comme ça qu'on progresse.",
    'bref': [
        "Boucle Pour = nombre de tours connu à l'avance.",
        "<code>Pour i de d à f Faire</code> → <code>for i in range(d, f + 1):</code>",
        "Somme et compteur commencent à <code>0</code>, produit à <code>1</code>, chaîne résultat à <code>\"\"</code>.",
        "Parcours à l'envers : <code>range(f, d - 1, -1)</code>.",
    ],
    'body': [
        ('ex1', "Table de multiplication · facile",
         EX("<p>Écrire un algorithme qui lit un entier <strong>n</strong> et affiche sa table de multiplication, de 1 à 10.</p>",
            ['n = 7'],
            ['7 x 1 = 7', '7 x 2 = 14', '…', '7 x 10 = 70'],
            DUO('''
                Algorithme Table
                Début
                    Écrire("n = ")
                    Lire(n)
                    Pour i de 1 à 10 Faire
                        Écrire(n, " x ", i, " = ", n * i)
                    Fin Pour
                Fin''', '''
                n = int(input("n = "))
                for i in range(1, 11):
                    print(n, "x", i, "=", n * i)''')
            + TDO([('n', 'Entier'), ('i', 'Entier')])
            + WARN("<code>range(1, 10)</code> s'arrête à 9 : la ligne <code>7 x 10 = 70</code> manquerait. Pour aller jusqu'à 10, la borne de fin est <strong>11</strong>."))),
        ('ex2', "Somme des nombres pairs · facile",
         EX("<p>Écrire un algorithme qui lit un entier <strong>n</strong> (n &gt; 0) et affiche la somme des nombres pairs compris entre 1 et n.</p>",
            ['n = 10'],
            ['S = 30'],
            DUO('''
                Algorithme SommePairs
                Début
                    Écrire("n = ")
                    Lire(n)
                    s ← 0
                    Pour i de 1 à n Faire
                        Si i MOD 2 = 0 Alors
                            s ← s + i
                        Fin Si
                    Fin Pour
                    Écrire("S = ", s)
                Fin''', '''
                n = int(input("n = "))
                s = 0
                for i in range(1, n + 1):
                    if i % 2 == 0:
                        s = s + i
                print("S =", s)''')
            + TDO([('n', 'Entier'), ('s', 'Entier'), ('i', 'Entier')])
            + T(['i', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
                [['s', '0', '2', '2', '6', '6', '12', '12', '20', '20', '30']], cap="Déroulement pour n = 10")
            + TIP("Autre solution, deux fois moins de tours : partir de 2 avec un pas de 2. <code>Pour i de 2 à n (pas = 2) Faire</code> → <code>for i in range(2, n + 1, 2):</code>, sans Si."))),
        ('ex3', "Puissance sans ** · moyen",
         EX("<p>Écrire un algorithme qui lit deux entiers <strong>a</strong> et <strong>b</strong> (b ≥ 0) et calcule a<sup>b</sup> avec une boucle, <strong>sans</strong> utiliser l'opérateur <code>**</code>.</p>",
            ['a = 2', 'b = 10'],
            ['2 puissance 10 = 1024'],
            DUO('''
                Algorithme Puissance
                Début
                    Écrire("a = ")
                    Lire(a)
                    Écrire("b = ")
                    Lire(b)
                    p ← 1
                    Pour i de 1 à b Faire
                        p ← p * a
                    Fin Pour
                    Écrire(a, " puissance ", b, " = ", p)
                Fin''', '''
                a = int(input("a = "))
                b = int(input("b = "))
                p = 1
                for i in range(1, b + 1):
                    p = p * a
                print(a, "puissance", b, "=", p)''')
            + TDO([('a', 'Entier'), ('b', 'Entier'), ('p', 'Entier'), ('i', 'Entier')])
            + WARN("Un produit commence à <strong>1</strong>, jamais à 0 : avec <code>p ← 0</code>, le résultat serait toujours 0.")
            + NOTE("Si b = 0, la boucle ne fait aucun tour et le programme affiche 1 : c'est juste, car a<sup>0</sup> = 1."))),
        ('ex4', "Nombre de diviseurs · moyen",
         EX("<p>Écrire un algorithme qui lit un entier <strong>n</strong> (n &gt; 0) et affiche le nombre de ses diviseurs.</p>",
            ['n = 12'],
            ['12 a 6 diviseurs'],
            DUO('''
                Algorithme Diviseurs
                Début
                    Écrire("n = ")
                    Lire(n)
                    nb ← 0
                    Pour d de 1 à n Faire
                        Si n MOD d = 0 Alors
                            nb ← nb + 1
                        Fin Si
                    Fin Pour
                    Écrire(n, " a ", nb, " diviseurs")
                Fin''', '''
                n = int(input("n = "))
                nb = 0
                for d in range(1, n + 1):
                    if n % d == 0:
                        nb = nb + 1
                print(n, "a", nb, "diviseurs")''')
            + TDO([('n', 'Entier'), ('nb', 'Entier'), ('d', 'Entier')])
            + "<p>Les diviseurs de 12 sont 1, 2, 3, 4, 6 et 12 : le compteur <code>nb</code> passe donc six fois dans <code>nb ← nb + 1</code>.</p>"
            + TIP("Un nombre qui a exactement 2 diviseurs (1 et lui-même) est <strong>premier</strong>. Avec ce programme, tu sais déjà tester si un nombre est premier : il suffit de vérifier <code>nb = 2</code>."))),
        ('ex5', "Occurrences d'une lettre · moyen",
         EX("<p>Écrire un algorithme qui lit une chaîne <strong>ch</strong> et un caractère <strong>c</strong>, puis affiche combien de fois c apparaît dans ch.</p>",
            ['ch = baccalaureat', 'c = a'],
            ['a apparaît 4 fois'],
            DUO('''
                Algorithme Occurrences
                Début
                    Écrire("ch = ")
                    Lire(ch)
                    Écrire("c = ")
                    Lire(c)
                    nb ← 0
                    Pour i de 0 à Long(ch) - 1 Faire
                        Si ch[i] = c Alors
                            nb ← nb + 1
                        Fin Si
                    Fin Pour
                    Écrire(c, " apparaît ", nb, " fois")
                Fin''', '''
                ch = input("ch = ")
                c = input("c = ")
                nb = 0
                for i in range(len(ch)):
                    if ch[i] == c:
                        nb = nb + 1
                print(c, "apparaît", nb, "fois")''')
            + TDO([('ch', 'Chaîne'), ('c', 'Caractère'), ('nb', 'Entier'), ('i', 'Entier')])
            + WARN("Les indices d'une chaîne vont de <strong>0</strong> à <code>Long(ch) - 1</code>. En Python, <code>range(len(ch))</code> donne exactement ces indices ; <code>range(1, len(ch) + 1)</code> sauterait la première lettre et finirait par une <code>IndexError</code>.")
            + NOTE("Ici on lit une chaîne : pas de <code>int()</code> autour de <code>input()</code>. Et attention aux majuscules : <code>\"A\"</code> et <code>\"a\"</code> sont deux caractères différents."))),
        ('ex6', "Le miroir d'une chaîne · difficile",
         EX("<p>Écrire un algorithme qui lit une chaîne <strong>ch</strong> et construit puis affiche son miroir (la chaîne écrite à l'envers), en utilisant une boucle Pour.</p>",
            ['ch = python'],
            ['Miroir : nohtyp'],
            DUO('''
                Algorithme Miroir
                Début
                    Écrire("ch = ")
                    Lire(ch)
                    inv ← ""
                    Pour i de Long(ch) - 1 à 0 (pas = -1) Faire
                        inv ← inv + ch[i]
                    Fin Pour
                    Écrire("Miroir : ", inv)
                Fin''', '''
                ch = input("ch = ")
                inv = ""
                for i in range(len(ch) - 1, -1, -1):
                    inv = inv + ch[i]
                print("Miroir :", inv)''')
            + TDO([('ch', 'Chaîne'), ('inv', 'Chaîne'), ('i', 'Entier')])
            + WARN("Pour descendre jusqu'à l'indice <strong>0</strong> inclus, la borne de fin de <code>range</code> est <strong>-1</strong> : <code>range(len(ch) - 1, 0, -1)</code> oublierait la première lettre et afficherait <code>nohty</code>.")
            + TIP("Autre solution, sans pas négatif : parcourir la chaîne normalement et ajouter chaque lettre <strong>devant</strong> le résultat. <code>inv ← ch[i] + inv</code> → <code>inv = ch[i] + inv</code>."))),
    ],
    'retenir': [
        "Avant d'écrire la boucle, fixe la valeur de départ : 0 pour une somme ou un compteur, 1 pour un produit, <code>\"\"</code> pour une chaîne.",
        "<code>Pour i de d à f</code> → <code>range(d, f + 1)</code> : la borne de fin est exclue en Python.",
        "Parcourir une chaîne : <code>range(len(ch))</code> ; à l'envers : <code>range(len(ch) - 1, -1, -1)</code>.",
        "Teste ton programme à la main sur l'exemple, ligne par ligne, avec un tableau de déroulement.",
    ],
    'faq': [
        ("Faut-il écrire le TDO dans la correction ?",
         "Oui. Au Bac, l'algorithme est accompagné de son tableau de déclaration des objets (TDO), qui donne le type de chaque variable, y compris le compteur de la boucle."),
        ("Pourquoi range(1, n + 1) et pas range(1, n) ?",
         "Parce que range s'arrête <strong>avant</strong> sa borne de fin. <code>range(1, n)</code> va de 1 à n − 1 ; pour inclure n comme dans <code>Pour i de 1 à n</code>, il faut écrire <code>range(1, n + 1)</code>."),
        ("Quand utiliser Pour plutôt que Tant que ?",
         "Quand le nombre de tours est connu avant d'entrer dans la boucle : de 1 à n, de 1 à 10, tous les caractères d'une chaîne. Si l'arrêt dépend d'une condition (par exemple n devient nul), on utilise Tant que."),
    ],
}

SERIES = [SERIE_POUR]

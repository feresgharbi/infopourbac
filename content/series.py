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

SERIE_TANT_QUE = {
    'slug': 'exercices/serie-boucle-tant-que',
    'short': 'Série : boucle Tant que',
    'kind': 'Exercices corrigés',
    'h1': "Série d'exercices corrigés : la boucle Tant que",
    'title': 'Exercices corrigés boucle Tant que (while) | Bac info',
    'desc': "6 exercices corrigés sur la boucle Tant que, du plus facile au plus difficile : algorithme, TDO et Python pour chaque exercice. Bac Sciences Tunisie.",
    'lead': "Six exercices sur la <strong>boucle Tant que</strong>, classés du plus facile au plus difficile. Pour chacun : l'énoncé, un exemple d'exécution, puis la correction complète (algorithme, TDO et Python). Cherche d'abord seul, sur papier, avant d'ouvrir la correction : c'est comme ça qu'on progresse.",
    'bref': [
        "Boucle Tant que = nombre de tours <strong>inconnu</strong> à l'avance : on répète tant que la condition est vraie.",
        "<code>Tant que condition Faire</code> → <code>while condition:</code>",
        "La condition est testée <strong>avant</strong> chaque tour : si elle est fausse dès le départ, la boucle ne fait aucun tour.",
        "Dans la boucle, une instruction doit faire évoluer la condition, sinon la boucle ne s'arrête jamais.",
    ],
    'body': [
        ('ex1', "Saisie contrôlée d'une note · facile",
         EX("<p>Écrire un algorithme qui lit une note <strong>note</strong> et la redemande tant qu'elle n'est pas comprise entre 0 et 20. Afficher ensuite la note acceptée.</p>",
            ['note = 25', 'note = -3', 'note = 15.5'],
            ['Note acceptée : 15.5'],
            DUO('''
                Algorithme SaisieNote
                Début
                    Écrire("note = ")
                    Lire(note)
                    Tant que note < 0 OU note > 20 Faire
                        Écrire("note = ")
                        Lire(note)
                    Fin Tant que
                    Écrire("Note acceptée : ", note)
                Fin''', '''
                note = float(input("note = "))
                while note < 0 or note > 20:
                    note = float(input("note = "))
                print("Note acceptée :", note)''')
            + TDO([('note', 'Réel')])
            + WARN("La condition décrit une note <strong>invalide</strong> : on reste dans la boucle tant que la note est fausse. Écrire <code>note ≥ 0 ET note ≤ 20</code> ferait exactement l'inverse.")
            + NOTE("La première lecture se fait <strong>avant</strong> la boucle, sinon la variable <code>note</code> n'a pas de valeur au moment du premier test."))),
        ('ex2', "Nombre de chiffres · facile",
         EX("<p>Écrire un algorithme qui lit un entier <strong>n</strong> (n ≥ 0) et affiche son nombre de chiffres.</p>",
            ['n = 2027'],
            ['2027 a 4 chiffres'],
            DUO('''
                Algorithme NbChiffres
                Début
                    Écrire("n = ")
                    Lire(n)
                    x ← n
                    nb ← 1
                    Tant que x ≥ 10 Faire
                        x ← x DIV 10
                        nb ← nb + 1
                    Fin Tant que
                    Écrire(n, " a ", nb, " chiffres")
                Fin''', '''
                n = int(input("n = "))
                x = n
                nb = 1
                while x >= 10:
                    x = x // 10
                    nb = nb + 1
                print(n, "a", nb, "chiffres")''')
            + TDO([('n', 'Entier'), ('x', 'Entier'), ('nb', 'Entier')])
            + T(['x', '2027', '202', '20', '2'], [['nb', '1', '2', '3', '4']], cap="Déroulement pour n = 2027")
            + TIP("On travaille sur une copie <code>x</code> pour garder <code>n</code> intact et pouvoir l'afficher à la fin.")
            + NOTE("Avec <code>nb ← 1</code> et la condition <code>x ≥ 10</code>, le cas n = 0 est juste : 0 a bien 1 chiffre."))),
        ('ex3', "Somme des chiffres · moyen",
         EX("<p>Écrire un algorithme qui lit un entier <strong>n</strong> (n ≥ 0) et affiche la somme de ses chiffres.</p>",
            ['n = 2027'],
            ['Somme des chiffres de 2027 = 11'],
            DUO('''
                Algorithme SommeChiffres
                Début
                    Écrire("n = ")
                    Lire(n)
                    x ← n
                    s ← 0
                    Tant que x ≠ 0 Faire
                        s ← s + x MOD 10
                        x ← x DIV 10
                    Fin Tant que
                    Écrire("Somme des chiffres de ", n, " = ", s)
                Fin''', '''
                n = int(input("n = "))
                x = n
                s = 0
                while x != 0:
                    s = s + x % 10
                    x = x // 10
                print("Somme des chiffres de", n, "=", s)''')
            + TDO([('n', 'Entier'), ('x', 'Entier'), ('s', 'Entier')])
            + T(['x au début du tour', '2027', '202', '20', '2'], [['x MOD 10', '7', '2', '0', '2'], ['s après le tour', '7', '9', '9', '11']], cap="Déroulement pour n = 2027 : après le 4ᵉ tour, x vaut 0 et la boucle s'arrête")
            + TIP("<code>x MOD 10</code> donne le dernier chiffre, <code>x DIV 10</code> le supprime. Ce duo revient dans beaucoup de sujets du Bac.")
            + WARN("En Python, la division entière s'écrit <code>//</code>. Avec <code>/</code>, x devient un réel (202.7, 20.27…) et la boucle ne s'arrête plus correctement."))),
        ('ex4', "Moyenne avec valeur d'arrêt · moyen",
         EX("<p>Écrire un algorithme qui lit des entiers jusqu'à ce que l'utilisateur tape <strong>0</strong>, puis affiche leur somme et leur moyenne (le 0 final ne compte pas).</p>",
            ['x = 12', 'x = 8', 'x = 16', 'x = 0'],
            ['Somme = 36', 'Moyenne = 12.0'],
            DUO('''
                Algorithme Moyenne
                Début
                    s ← 0
                    nb ← 0
                    Écrire("x = ")
                    Lire(x)
                    Tant que x ≠ 0 Faire
                        s ← s + x
                        nb ← nb + 1
                        Écrire("x = ")
                        Lire(x)
                    Fin Tant que
                    Si nb > 0 Alors
                        Écrire("Somme = ", s)
                        Écrire("Moyenne = ", s / nb)
                    Sinon
                        Écrire("Aucun nombre saisi")
                    Fin Si
                Fin''', '''
                s = 0
                nb = 0
                x = int(input("x = "))
                while x != 0:
                    s = s + x
                    nb = nb + 1
                    x = int(input("x = "))
                if nb > 0:
                    print("Somme =", s)
                    print("Moyenne =", s / nb)
                else:
                    print("Aucun nombre saisi")''')
            + TDO([('s', 'Entier'), ('nb', 'Entier'), ('x', 'Entier')])
            + WARN("Si l'utilisateur tape 0 tout de suite, <code>nb</code> vaut 0 et <code>s / nb</code> provoque une division par zéro (<code>ZeroDivisionError</code>). D'où le test <code>Si nb &gt; 0</code>.")
            + NOTE("La lecture suivante se fait à la <strong>fin</strong> du corps de la boucle : ainsi, le 0 est testé avant d'être ajouté à la somme."))),
        ('ex5', "L'inverse d'un nombre · moyen",
         EX("<p>Écrire un algorithme qui lit un entier <strong>n</strong> (n &gt; 0) et construit puis affiche le nombre obtenu en écrivant ses chiffres à l'envers.</p>",
            ['n = 2027'],
            ['Inverse de 2027 : 7202'],
            DUO('''
                Algorithme Inverse
                Début
                    Écrire("n = ")
                    Lire(n)
                    x ← n
                    inv ← 0
                    Tant que x ≠ 0 Faire
                        inv ← inv * 10 + x MOD 10
                        x ← x DIV 10
                    Fin Tant que
                    Écrire("Inverse de ", n, " : ", inv)
                Fin''', '''
                n = int(input("n = "))
                x = n
                inv = 0
                while x != 0:
                    inv = inv * 10 + x % 10
                    x = x // 10
                print("Inverse de", n, ":", inv)''')
            + TDO([('n', 'Entier'), ('x', 'Entier'), ('inv', 'Entier')])
            + T(['x au début du tour', '2027', '202', '20', '2'], [['inv après le tour', '7', '72', '720', '7202']], cap="Déroulement pour n = 2027 : après le 4ᵉ tour, x vaut 0 et la boucle s'arrête")
            + TIP("<code>inv * 10</code> décale les chiffres déjà placés d'un rang vers la gauche, puis on ajoute le nouveau chiffre à droite.")
            + NOTE("Avec ce programme, tester si un nombre est un <strong>palindrome</strong> devient facile : il suffit de vérifier <code>inv = n</code>. Attention : l'inverse de 1200 est 21, les zéros de droite disparaissent."))),
        ('ex6', "La suite de Syracuse · difficile",
         EX("<p>On part d'un entier <strong>n</strong> (n &gt; 0). Tant que le nombre ne vaut pas 1 : s'il est pair, on le divise par 2 ; sinon, on le multiplie par 3 et on ajoute 1. Écrire un algorithme qui affiche le nombre d'étapes pour arriver à 1.</p>",
            ['n = 6'],
            ['6 arrive à 1 en 8 étapes'],
            DUO('''
                Algorithme Syracuse
                Début
                    Écrire("n = ")
                    Lire(n)
                    x ← n
                    nb ← 0
                    Tant que x ≠ 1 Faire
                        Si x MOD 2 = 0 Alors
                            x ← x DIV 2
                        Sinon
                            x ← 3 * x + 1
                        Fin Si
                        nb ← nb + 1
                    Fin Tant que
                    Écrire(n, " arrive à 1 en ", nb, " étapes")
                Fin''', '''
                n = int(input("n = "))
                x = n
                nb = 0
                while x != 1:
                    if x % 2 == 0:
                        x = x // 2
                    else:
                        x = 3 * x + 1
                    nb = nb + 1
                print(n, "arrive à 1 en", nb, "étapes")''')
            + TDO([('n', 'Entier'), ('x', 'Entier'), ('nb', 'Entier')])
            + T(['étape', '0', '1', '2', '3', '4', '5', '6', '7', '8'], [['x', '6', '3', '10', '5', '16', '8', '4', '2', '1']], cap="Déroulement pour n = 6")
            + WARN("Ici, on ne peut pas utiliser une boucle Pour : personne ne sait à l'avance combien d'étapes il faudra. C'est exactement le cas où Tant que est obligatoire.")
            + NOTE("<code>nb ← nb + 1</code> est placé <strong>après</strong> le Si, pour compter une étape dans les deux cas (pair et impair). Si n = 1 au départ, la boucle ne fait aucun tour et le programme affiche 0 étape."))),
    ],
    'retenir': [
        "Tant que : on répète tant que la condition est <strong>vraie</strong> ; elle est testée avant chaque tour.",
        "Initialise avant la boucle tout ce que la condition utilise (première lecture, copie <code>x ← n</code>…).",
        "Dans le corps de la boucle, fais évoluer la condition (nouvelle lecture, <code>x ← x DIV 10</code>…), sinon la boucle est infinie.",
        "Chiffres d'un entier : <code>x MOD 10</code> donne le dernier, <code>x DIV 10</code> le supprime ; en Python <code>%</code> et <code>//</code>.",
    ],
    'faq': [
        ("Quelle différence entre Pour et Tant que ?",
         "Avec Pour, le nombre de tours est connu avant d'entrer dans la boucle (de 1 à n). Avec Tant que, la boucle s'arrête quand une condition devient fausse, sans savoir à l'avance combien de tours il faudra : saisie contrôlée, chiffres d'un nombre, valeur d'arrêt."),
        ("Pourquoi ma boucle Tant que ne s'arrête jamais ?",
         "Parce que rien dans le corps de la boucle ne rend la condition fausse. Vérifie qu'une instruction modifie la variable testée à chaque tour : nouvelle lecture, <code>x ← x DIV 10</code>, compteur qui augmente…"),
        ("Faut-il écrire le TDO dans la correction ?",
         "Oui. Au Bac, l'algorithme est accompagné de son tableau de déclaration des objets (TDO), qui donne le type de chaque variable."),
    ],
}

SERIES = [SERIE_POUR, SERIE_TANT_QUE]

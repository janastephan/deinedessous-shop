/** Sieben Verarbeitung-Beiträge von Jana; Originaltexte und sichtbare Platzhalter bleiben erhalten. */
import type { Article } from "./wissen";

export const VERARBEITUNG: Record<string, Partial<Article>> = {
  "diese-stiche-braucht-deine-maschine": {
    "body": [
      {
        "type": "p",
        "text": "Elastische Stoffe und Gummis brauchen Nähte, die mitdehnen. Ein gerader Stich reißt, sobald du am Stoff ziehst. Hier siehst du, welche Stiche du für Dessous brauchst und wie du sie einstellst."
      },
      {
        "type": "ul",
        "items": [
          "Elastische Nähte brauchen dehnbare Stiche.",
          "Zickzack und Dreifach-Zickzack sind die wichtigsten.",
          "Teste Stichlänge und -breite immer an einem Probestück.",
          "Eine feine Stretchnadel gehört dazu."
        ]
      },
      {
        "type": "h2",
        "text": "Warum ein gerader Stich nicht reicht"
      },
      {
        "type": "p",
        "text": "Ein gerader Stich hat keine Reserve. Dehnt sich der Stoff, reißt der Faden. Bei Dessous, die du anziehst und bewegst, passiert das schnell."
      },
      {
        "type": "h2",
        "text": "Die wichtigsten Stiche"
      },
      {
        "type": "cards",
        "items": [
          {
            "title": "Zickzack: dehnt mit, gut für Gummis und Kanten",
            "text": ""
          },
          {
            "title": "Dreifach-Zickzack: dichter und stabiler, gut für belastete Nähte",
            "text": ""
          },
          {
            "title": "Stretchstich oder Elastikstich: Spezialstich vieler Maschinen, der mitdehnt",
            "text": ""
          },
          {
            "title": "Geradstich: nur für Nähte, die nicht gedehnt werden, zum Beispiel Zierabsteppung ohne Zug",
            "text": ""
          }
        ]
      },
      {
        "type": "info",
        "text": "Welche Stiche deine Maschine hat, steht in ihrer Anleitung. [Eure Empfehlung je Maschine ergänzen]"
      },
      {
        "type": "h2",
        "text": "So stellst du den Stich ein"
      },
      {
        "type": "ol",
        "items": [
          "Wähle den Stich und setze eine feine Stretchnadel ein.",
          "Nähe auf einem Probestück aus demselben Stoff.",
          "Prüfe, ob die Naht beim Dehnen hält und der Stoff nicht wellt.",
          "Passe Stichlänge und -breite in kleinen Schritten an."
        ]
      },
      {
        "type": "info",
        "text": "Das Probestück sollte dieselben Lagen haben wie deine echte Naht."
      },
      {
        "type": "h2",
        "text": "Garn und Nadel"
      },
      {
        "type": "p",
        "text": "Nimm ein Garn, das zum Stoff passt, und eine feine Stretchnadel. Eine stumpfe oder zu dicke Nadel hinterlässt Löcher. [Eure Garn- und Nadelempfehlung ergänzen]"
      },
      {
        "type": "h2",
        "text": "Typische Fehler"
      },
      {
        "type": "cards",
        "items": [
          {
            "title": "Die Naht reißt beim Dehnen. Lösung: dehnbaren Stich nutzen.",
            "text": ""
          },
          {
            "title": "Der Stoff wellt sich. Lösung: Stichlänge anpassen und nicht ziehen.",
            "text": ""
          },
          {
            "title": "Die Naht überspringt Stiche. Lösung: frische Stretchnadel einsetzen.",
            "text": ""
          }
        ]
      }
    ],
    "description": "Zickzack, Dreifach-Zickzack und Co.: Diese Stiche braucht deine Nähmaschine für elastische Dessous.",
    "faq": [
      {
        "q": "Brauche ich eine Overlock?",
        "a": "Nein. Mit Zickzack oder Dreifach-Zickzack lassen sich Dessous nähen."
      },
      {
        "q": "Welche Stichlänge ist richtig?",
        "a": "Das hängt von Stoff und Maschine ab. Teste am Probestück."
      },
      {
        "q": "Kann ich dehnbare Stiche auch für Spitze nehmen?",
        "a": "Ja, wenn die Spitze elastisch ist."
      }
    ],
    "fazit": "Mit dem richtigen Stich und einem Probestück halten deine Nähte, auch wenn sie gedehnt werden.",
    "relatedSlugs": [
      "richtig-zuschneiden",
      "auftrennen-der-trick",
      "die-dehnungsformel"
    ]
  },
  "richtig-zuschneiden": {
    "body": [
      {
        "type": "p",
        "text": "Ein sauberer Zuschnitt spart später Ärger. Elastische Stoffe und Spitze verziehen sich leicht. Hier siehst du, wie du sie ruhig und genau zuschneidest."
      },
      {
        "type": "ul",
        "items": [
          "Stoff nicht ziehen, sondern locker auflegen.",
          "Dehnrichtung laut Schnittmuster beachten.",
          "Gewichte halten den Stoff schonender als Nadeln.",
          "Teile beschriften und zählen."
        ]
      },
      {
        "type": "h2",
        "text": "Das brauchst du"
      },
      {
        "type": "check",
        "items": [
          "Rollschneider und Schneidematte oder scharfe Schere",
          "Gewichte oder Nadeln",
          "Schnittmuster und Anleitung",
          "Markierstift oder Kreide für Stoffe"
        ]
      },
      {
        "type": "h2",
        "text": "Rollschneider oder Schere?"
      },
      {
        "type": "p",
        "text": "Beides funktioniert. Der Rollschneider schneidet elastische Stoffe oft genauer, weil der Stoff nicht angehoben wird. Mit der Schere arbeitest du ruhig und mit langen Schnitten. Wichtig ist, dass beides scharf ist."
      },
      {
        "type": "h2",
        "text": "Auflegen und fixieren"
      },
      {
        "type": "ol",
        "items": [
          "Lege den Stoff flach und glatt auf, ohne ihn zu dehnen.",
          "Lege die Schnittteile mit den Pfeilen in die richtige Richtung auf.",
          "Fixiere sie mit Gewichten oder Nadeln.",
          "Schneide mit ruhigen Zügen."
        ]
      },
      {
        "type": "h2",
        "text": "Spitze zuschneiden"
      },
      {
        "type": "p",
        "text": "Beachte Muster und Bogenkante und lege die Teile so, dass sie an den richtigen Stellen liegen. Schneide Spitze mit scharfer Schere. Mehr zu Spitze in „[Spitze erklärt](/wissen/spitze-erklaert)“."
      },
      {
        "type": "h2",
        "text": "Markieren und beschriften"
      },
      {
        "type": "p",
        "text": "Übertrage Kerben und Linien und beschrifte jedes Teil mit Namen und Seite. So verwechselst du nichts."
      }
    ],
    "description": "Rollschneider oder Schere, Gewichte statt Nadeln: So schneidest du elastische Stoffe und Spitze sauber zu.",
    "faq": [
      {
        "q": "Muss ich den Stoff vorwaschen?",
        "a": "Ja, nach Pflegehinweis des Stoffs."
      },
      {
        "q": "Was, wenn ich mich verschneide?",
        "a": "Plane eine Reserve ein. [Hinweis auf euren Stoff-Service ergänzen]"
      }
    ],
    "fazit": "Mit scharfem Werkzeug, locker aufgelegtem Stoff und Gewichten gelingt der Zuschnitt.",
    "relatedSlugs": [
      "nahtzugaben-zurueckschneiden",
      "diese-stiche-braucht-deine-maschine",
      "wie-schneide-ich-die-teile-fuer-meinen-bh-zu"
    ]
  },
  "nahtzugaben-zurueckschneiden": {
    "body": [
      {
        "type": "p",
        "text": "Zu viel Stoff in der Naht trägt auf und drückt. Nahtzugaben zurückzuschneiden macht Kanten flach und angenehm. Hier siehst du, wie du es sauber machst."
      },
      {
        "type": "ul",
        "items": [
          "Zurückschneiden lässt Nähte flacher liegen.",
          "Erst nähen, dann kürzen.",
          "Bei Kurven die Zugabe einschneiden.",
          "Schneide nicht in die Naht."
        ]
      },
      {
        "type": "h2",
        "text": "Warum zurückschneiden?"
      },
      {
        "type": "p",
        "text": "Dicke Nahtzugaben drücken auf der Haut und zeichnen sich unter Kleidung ab. Gekürzt liegen sie flacher."
      },
      {
        "type": "h2",
        "text": "Was du brauchst"
      },
      {
        "type": "check",
        "items": [
          "kleine, scharfe Schere",
          "helles Licht",
          "Geduld"
        ]
      },
      {
        "type": "h2",
        "text": "So gehst du vor"
      },
      {
        "type": "ol",
        "items": [
          "Nähe die Naht fertig und prüfe, ob sie hält.",
          "Kürze die Zugabe vorsichtig. Wie weit, steht im Schnittmuster. [Eure Angabe ergänzen]",
          "Bei Rundungen die Zugabe einschneiden, ohne in die Naht zu schneiden.",
          "Bügle, falls der Stoff es erlaubt, nach Pflegehinweis."
        ]
      },
      {
        "type": "info",
        "text": "Zwischen Naht und Schnitt muss ein Rest Stoff bleiben."
      },
      {
        "type": "h2",
        "text": "Wo du es nicht tust"
      },
      {
        "type": "p",
        "text": "Bei Nähten, die stark belastet werden, etwa an Trägern, lässt du die Zugabe laut Anleitung stehen."
      },
      {
        "type": "h2",
        "text": "Typische Fehler"
      },
      {
        "type": "cards",
        "items": [
          {
            "title": "In die Naht geschnitten. Lösung: mit Abstand arbeiten.",
            "text": ""
          },
          {
            "title": "Zu früh gekürzt. Lösung: erst Probe tragen.",
            "text": ""
          },
          {
            "title": "Zu stark gekürzt. Lösung: lieber zu viel als zu wenig stehen lassen.",
            "text": ""
          }
        ]
      }
    ],
    "description": "Wann und wie du Nahtzugaben zurückschneidest, damit Kanten flach liegen und nicht aufträgen.",
    "faq": [
      {
        "q": "Muss ich immer zurückschneiden?",
        "a": "Nicht immer. Das Schnittmuster sagt, wo es sinnvoll ist."
      },
      {
        "q": "Reicht eine normale Schere?",
        "a": "Eine kleine, scharfe Schere ist besser."
      }
    ],
    "fazit": "Ein paar Schnitte machen Nähte flacher und angenehmer.",
    "relatedSlugs": [
      "richtig-zuschneiden",
      "auftrennen-der-trick",
      "diese-stiche-braucht-deine-maschine"
    ]
  },
  "die-dehnungsformel": {
    "body": [
      {
        "type": "p",
        "text": "Schnittmuster geben oft an, wie viel dein Stoff dehnbar sein muss. Mit einer kleinen Formel prüfst du das in wenigen Sekunden."
      },
      {
        "type": "ul",
        "items": [
          "Dehnung in Prozent zeigt, wie elastisch ein Stoff ist.",
          "Du brauchst nur Lineal und Stoffstück.",
          "Vergleiche das Ergebnis mit der Angabe im Schnittmuster.",
          "Teste immer in der Dehnrichtung."
        ]
      },
      {
        "type": "h2",
        "text": "Die Formel"
      },
      {
        "type": "p",
        "text": "Dehnung in Prozent = (gedehnte Länge − Ausgangslänge) ÷ Ausgangslänge × 100."
      },
      {
        "type": "h2",
        "text": "So misst du"
      },
      {
        "type": "ol",
        "items": [
          "Lege den Stoff entspannt, ohne zu ziehen, und markiere eine Strecke, zum Beispiel 10 cm.",
          "Dehne die Strecke vorsichtig, bis sie sich ohne Kraftaufwand nicht mehr weiter dehnen lässt.",
          "Miss die gedehnte Länge.",
          "Setze beide Werte in die Formel ein."
        ]
      },
      {
        "type": "info",
        "text": "Dehne in der Richtung, die dein Schnittmuster verlangt, meist quer zum Fadenlauf."
      },
      {
        "type": "h2",
        "text": "Ein Beispiel"
      },
      {
        "type": "cards",
        "items": [
          {
            "title": "Ausgangslänge: 10 cm",
            "text": ""
          },
          {
            "title": "Gedehnte Länge: 15 cm",
            "text": ""
          },
          {
            "title": "Rechnung: (15 − 10) ÷ 10 × 100 = 50 Prozent",
            "text": ""
          }
        ]
      },
      {
        "type": "info",
        "text": "Das ist nur ein Rechenbeispiel. Die Werte deines Stoffs können anders sein."
      },
      {
        "type": "h2",
        "text": "Was du mit dem Ergebnis machst"
      },
      {
        "type": "p",
        "text": "Vergleiche deine Dehnung mit der Angabe im Schnittmuster. Ist sie deutlich geringer, sitzt das Teil später zu eng. Ist sie deutlich größer, kann es zu weit werden. [Eure Angaben ergänzen]"
      },
      {
        "type": "h2",
        "text": "Gummi und Bänder"
      },
      {
        "type": "p",
        "text": "Auch bei elastischen Bändern hilft die Formel. Die Länge, auf die du das Band zuschneidest, steht im Schnittmuster."
      }
    ],
    "description": "Mit der Dehnungsformel prüfst du, ob ein Stoff oder Gummi zum Schnittmuster passt.",
    "faq": [
      {
        "q": "Muss ich das bei jedem Stoff machen?",
        "a": "Wenn du unsicher bist, ja. Es dauert nur kurz."
      },
      {
        "q": "Wie genau ist das?",
        "a": "Es ist eine Orientierung. Ein Probeteil schafft Sicherheit."
      }
    ],
    "fazit": "Mit einer einfachen Rechnung findest du heraus, ob dein Stoff zum Schnittmuster passt.",
    "relatedSlugs": [
      "diese-stiche-braucht-deine-maschine",
      "richtig-zuschneiden",
      "welche-traegerbreite-waehle-ich"
    ]
  },
  "welche-traegerbreite-waehle-ich": {
    "body": [
      {
        "type": "p",
        "text": "Träger tragen Gewicht und prägen den Look. Hier siehst du, wie du die richtige Breite wählst."
      },
      {
        "type": "ul",
        "items": [
          "Schmale Träger wirken zart, breite geben mehr Halt.",
          "Das Schnittmuster nennt meist eine Breite.",
          "Das Zubehör muss zur Breite passen.",
          "Probiere im Zweifel am Probeteil."
        ]
      },
      {
        "type": "h2",
        "text": "Was die Breite bewirkt"
      },
      {
        "type": "p",
        "text": "Schmale Träger wirken filigran, breite verteilen das Gewicht besser und geben oft mehr Halt, besonders bei größeren Cups. Das sind Erfahrungswerte und keine festen Regeln."
      },
      {
        "type": "h2",
        "text": "Die Breiten im Überblick"
      },
      {
        "type": "cards",
        "items": [
          {
            "title": "Schmal: zart, für leichte Modelle",
            "text": ""
          },
          {
            "title": "Mittel: vielseitig",
            "text": ""
          },
          {
            "title": "Breit: mehr Halt, für größere Cups",
            "text": ""
          }
        ]
      },
      {
        "type": "info",
        "text": "[Eure Breiten und die Empfehlung je Cup-Größe ergänzen]"
      },
      {
        "type": "h2",
        "text": "Drei Fragen vorab"
      },
      {
        "type": "check",
        "items": [
          "Wie viel Halt brauche ich?",
          "Soll der Träger sichtbar sein?",
          "Passt die Breite zu Ringen und Schiebern?"
        ]
      },
      {
        "type": "h2",
        "text": "Das Zubehör muss passen"
      },
      {
        "type": "p",
        "text": "Die Innenweite von Ring und Schieber muss zur Bandbreite passen. Ist sie zu groß, rutscht der Träger, ist sie zu klein, passt das Band nicht durch. Mehr in „[Schulterband erklärt](/wissen/schulterband-erklaert)“."
      },
      {
        "type": "h2",
        "text": "Probeteil"
      },
      {
        "type": "p",
        "text": "Nähe ein Probeteil mit dem Schulterband deiner Wahl und prüfe, ob es bequem sitzt."
      }
    ],
    "description": "Schmal, mittel oder breit: Welche Trägerbreite zu deinem BH und deinem Look passt.",
    "faq": [
      {
        "q": "Kann ich die Breite später ändern?",
        "a": "Ja, wenn die Träger nur an Ringen befestigt sind."
      },
      {
        "q": "Wie breit ist ein Standardträger?",
        "a": "Das hängt vom Schnittmuster ab. [Eure Angaben ergänzen]"
      }
    ],
    "fazit": "Wähle die Breite nach Halt, Look und Zubehör. Ein Probeteil zeigt, ob sie bequem sitzt.",
    "relatedSlugs": [
      "schulterband-erklaert",
      "die-dehnungsformel",
      "picot-oder-paspel-was-ist-leichter-zu-vernaehen"
    ]
  },
  "picot-oder-paspel-was-ist-leichter-zu-vernaehen": {
    "body": [
      {
        "type": "p",
        "text": "Beide Kanten sehen schön aus, aber sie nähen sich unterschiedlich. Hier siehst du, worauf du bei jeder achten musst."
      },
      {
        "type": "ul",
        "items": [
          "Die glatte Paspelkante ist für den Einstieg meist leichter.",
          "Bei Picot müssen die Schlaufen frei bleiben.",
          "Beide nähst du mit dehnbarem Stich.",
          "Teste immer an einem Probestück."
        ]
      },
      {
        "type": "h2",
        "text": "Der Vergleich"
      },
      {
        "type": "cards",
        "items": [
          {
            "title": "Paspel: glatte Kante, einfach zu führen",
            "text": ""
          },
          {
            "title": "Picot: Schlaufen, mehr Aufmerksamkeit nötig",
            "text": ""
          }
        ]
      },
      {
        "type": "info",
        "text": "Das ist ein Erfahrungswert. Wie leicht es dir fällt, hängt von deiner Übung ab."
      },
      {
        "type": "h2",
        "text": "Paspel vernähen"
      },
      {
        "type": "ol",
        "items": [
          "Stecke das Band mit Wonder Clips fest.",
          "Nähe mit Zickzack oder Dreifach-Zickzack.",
          "Dehne das Band gleichmäßig und leicht mit."
        ]
      },
      {
        "type": "h2",
        "text": "Picot vernähen"
      },
      {
        "type": "ol",
        "items": [
          "Lege das Band so, dass die Schlaufen außerhalb der Naht liegen.",
          "Nähe mit dehnbarem Stich, ohne die Schlaufen zu fassen.",
          "Prüfe die Naht auf der Vorderseite."
        ]
      },
      {
        "type": "info",
        "text": "Bei Picot geht eine Naht, die zu nah an den Schlaufen läuft, schnell schief."
      },
      {
        "type": "h2",
        "text": "Wann du welche nimmst"
      },
      {
        "type": "p",
        "text": "Wenn du neu anfängst, wähle Paspel. Mit Übung kannst du Picot nähen. Mehr zum Unterschied in „[Unterschied Picot und Paspel](/wissen/unterschied-picot-und-paspel)“."
      }
    ],
    "description": "Picot oder Paspel: Welche Kante lässt sich leichter vernähen und worauf du achtest.",
    "faq": [
      {
        "q": "Welche Kante hält länger?",
        "a": "Das hängt von Material und Verarbeitung ab."
      },
      {
        "q": "Kann ich Picot und Paspel mischen?",
        "a": "Ja, zum Beispiel am Beinabschluss und am Bund."
      }
    ],
    "fazit": "Paspel ist leichter, Picot verlangt Übung. Teste beides am Probestück.",
    "relatedSlugs": [
      "unterschied-picot-und-paspel",
      "diese-stiche-braucht-deine-maschine",
      "welche-traegerbreite-waehle-ich"
    ]
  },
  "auftrennen-der-trick": {
    "body": [
      {
        "type": "p",
        "text": "Ein falscher Stich ist schnell passiert. Beim Auftrennen kannst du Stoff und Spitze aber leicht beschädigen. Mit einem einfachen Trick geht es schonend."
      },
      {
        "type": "ul",
        "items": [
          "Verwende einen Trenner und gutes Licht.",
          "Trenne die Fäden in kleinen Abständen auf.",
          "Ziehe nicht am Stoff.",
          "Bei Spitze besonders vorsichtig sein."
        ]
      },
      {
        "type": "h2",
        "text": "Das brauchst du"
      },
      {
        "type": "check",
        "items": [
          "Nahttrenner",
          "kleine Schere",
          "Pinzette",
          "helles Licht"
        ]
      },
      {
        "type": "h2",
        "text": "Der Trick"
      },
      {
        "type": "ol",
        "items": [
          "Hebe den Faden auf einer Seite mit dem Trenner an und schneide ihn alle paar Stiche durch.",
          "Ziehe den Faden auf der anderen Seite ab.",
          "Entferne die Fadenreste mit Pinzette oder Fusselroller."
        ]
      },
      {
        "type": "info",
        "text": "Arbeite langsam. Eile beschädigt den Stoff."
      },
      {
        "type": "h2",
        "text": "Bei dehnbaren Nähten"
      },
      {
        "type": "p",
        "text": "Dehnbare Stiche lassen sich schwieriger auftrennen. Löse sie Stich für Stich und ziehe nicht am Stoff."
      },
      {
        "type": "h2",
        "text": "Bei Spitze"
      },
      {
        "type": "p",
        "text": "Spitze ist empfindlich. Arbeite mit Trenner und Pinzette und ziehe nur am Faden. Mehr in „[Spitze erklärt](/wissen/spitze-erklaert)“."
      },
      {
        "type": "h2",
        "text": "Typische Fehler"
      },
      {
        "type": "cards",
        "items": [
          {
            "title": "Am Stoff gezogen. Lösung: Faden lösen, nicht ziehen.",
            "text": ""
          },
          {
            "title": "In den Stoff geschnitten. Lösung: mit Trenner arbeiten.",
            "text": ""
          },
          {
            "title": "Fadenreste bleiben. Lösung: mit Fusselroller entfernen.",
            "text": ""
          }
        ]
      }
    ],
    "description": "Mit dem richtigen Werkzeug und einem Trick trennst du Nähte auf, ohne den Stoff zu beschädigen.",
    "faq": [
      {
        "q": "Wie vermeide ich Löcher?",
        "a": "Verwende eine feine Nadel und trenne vorsichtig."
      },
      {
        "q": "Kann ich eine Naht reparieren?",
        "a": "Oft ja. Prüfe, ob der Stoff Löcher hat."
      }
    ],
    "fazit": "Mit Trenner, Licht und Geduld gelingt das Auftrennen ohne Schäden.",
    "relatedSlugs": [
      "diese-stiche-braucht-deine-maschine",
      "nahtzugaben-zurueckschneiden",
      "richtig-zuschneiden"
    ]
  }
};

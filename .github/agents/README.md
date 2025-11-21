# Workflow d'Agents IA

Ce dossier contient un système d'agents IA spécialisés pour orchestrer le développement de projets.

## 🎯 Vue d'ensemble

Le système est composé de 4 agents qui travaillent ensemble pour transformer une idée en projet complet :

- **Manager** : Agent coordinateur qui délègue les tâches
- **Architecture** : Conçoit l'architecture technique
- **Code** : Implémente le code
- **Documentation** : Rédige la documentation

## 🚀 Comment utiliser

### Démarrage rapide

1. Ouvrez le chat GitHub Copilot dans VS Code
2. Sélectionnez l'agent `@Manager` dans le menu déroulant
3. Décrivez votre idée de projet

Exemple :

```
@Manager Je veux créer une application de gestion de tâches en React avec TypeScript
```

### Workflow automatique

L'agent Manager va :

1. Analyser votre demande
2. Déléguer à l'agent **Architecture** pour concevoir la structure
3. Confier à l'agent **Code** l'implémentation
4. Demander à l'agent **Documentation** de rédiger la doc

### Utilisation manuelle des agents

Vous pouvez aussi utiliser les agents individuellement :

- `@Architecture` : Pour définir uniquement l'architecture
- `@Code` : Pour implémenter du code selon des specs
- `@Documentation` : Pour générer de la documentation

## 🔄 Handoffs (Transferts)

Chaque agent propose des boutons de transfert pour passer facilement à l'étape suivante :

- **Manager** → Architecture / Code / Documentation
- **Architecture** → Code
- **Code** → Documentation

## 📋 Structure des agents

Chaque agent est défini dans un fichier `.agent.md` avec :

- **Description** : Rôle de l'agent
- **Tools** : Outils disponibles
- **Handoffs** : Transferts possibles vers d'autres agents
- **Instructions** : Comportement et responsabilités

## 🛠️ Outils utilisés

- `runSubagent` : Permet au Manager de déléguer aux sous-agents
- `search`, `fetch` : Recherche et récupération d'informations
- Outils de création/édition de fichiers (pour l'agent Code)

## 💡 Bonnes pratiques

1. **Commencez par le Manager** pour des projets complets
2. **Soyez précis** dans vos descriptions
3. **Validez chaque étape** avant de passer à la suivante
4. **Utilisez les handoffs** pour des transitions fluides

## 📚 En savoir plus

- [Documentation VS Code Custom Agents](https://code.visualstudio.com/docs/copilot/customization/custom-agents)
- [Documentation Chat Sessions](https://code.visualstudio.com/docs/copilot/chat/chat-sessions)

## 🎨 Personnalisation

Vous pouvez modifier les agents dans `.github/agents/` :

- `manager.agent.md` : Coordinateur principal
- `architecture.agent.md` : Architecte technique
- `code.agent.md` : Développeur
- `documentation.agent.md` : Rédacteur technique

N'hésitez pas à adapter les instructions selon vos besoins !

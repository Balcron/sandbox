#!/usr/bin/env node
// Affiche quelques informations sur la machine, en français et en couleur.
import os from 'node:os';
import chalk from 'chalk';

const formaterOctets = (octets) => {
  const unites = ['o', 'Ko', 'Mo', 'Go', 'To'];
  let valeur = octets;
  let i = 0;
  while (valeur >= 1024 && i < unites.length - 1) {
    valeur /= 1024;
    i++;
  }
  return `${valeur.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} ${unites[i]}`;
};

const heure = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'full',
  timeStyle: 'medium',
}).format(new Date());

const libre = os.freemem();
const total = os.totalmem();
const ratioLibre = libre / total;
// Vert si la mémoire est confortable, jaune si elle baisse, rouge si elle est critique.
const couleurMemoire =
  ratioLibre > 0.4 ? chalk.green : ratioLibre > 0.15 ? chalk.yellow : chalk.red;

const ligne = (libelle, valeur) => console.log(`${chalk.bold.cyan(libelle.padEnd(18))}: ${valeur}`);

ligne('Nom de la machine', chalk.magenta(os.hostname()));
ligne('Version de Node', chalk.green(process.version));
ligne(
  'Mémoire libre',
  `${couleurMemoire(formaterOctets(libre))} ${chalk.dim(`sur ${formaterOctets(total)}`)}`,
);
ligne('Heure', chalk.yellow(heure));

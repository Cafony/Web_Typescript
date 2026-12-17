import './style.css';
import { createClientForm } from './client_form';

const app = document.querySelector<HTMLElement>('#app');

if (app) {
    createClientForm(app);
}
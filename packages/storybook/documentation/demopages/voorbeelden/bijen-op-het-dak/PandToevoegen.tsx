import { PandFormulier } from './PandFormulier';
import { addPand } from './pandenStorage';

const PandToevoegen = () => <PandFormulier modus="toevoegen" onOpslaan={addPand} />;

export default PandToevoegen;

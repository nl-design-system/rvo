import { PandFormulier } from './PandFormulier';
import { clearEditPandIndex, getEditPandIndex, getPanden, updatePand } from './pandenStorage';

const PandWijzigen = () => {
  const editIndex = getEditPandIndex();
  const bestaandPand = editIndex !== null ? getPanden()[editIndex] : null;

  return (
    <PandFormulier
      modus="wijzigen"
      bestaandPand={bestaandPand}
      onOpslaan={(pand) => {
        if (editIndex !== null) {
          updatePand(editIndex, pand);
          clearEditPandIndex();
        }
      }}
    />
  );
};

export default PandWijzigen;

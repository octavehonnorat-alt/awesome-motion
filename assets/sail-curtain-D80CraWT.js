var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { sail } from '../prints';

export default element({
  id: 'sail-curtain', kind: 'reveal', name: 'Regatta blinds',
  line: 'The boat leads a blinds reveal. Click to replay.', paper: '#b0eaff',
  sample: '<button type="button">Set sail ↻</button>',
  params: paints('#3182ff', '#ff6038'),
  setup(s) { return curtain(s, sail, 'blinds'); },
});
`;export{e as default};
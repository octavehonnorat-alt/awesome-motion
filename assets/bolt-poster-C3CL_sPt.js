var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { bolt } from '../prints';

export default element({
  id: 'bolt-poster', kind: 'card', name: 'Voltage sleeve',
  line: 'Tilt the sleeve to bring the bolt to life.', paper: '#bdb6fa',
  sample: '<button type="button">Voltage No. 11</button>',
  params: paints('#ffdc27', '#ffffff'),
  setup(s) { return poster(s, bolt, 'cover'); },
});
`;export{e as default};
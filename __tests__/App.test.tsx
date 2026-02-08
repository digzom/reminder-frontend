import renderer from 'react-test-renderer';

import App from '../App';

it('renders home screen', () => {
  const tree = renderer.create(<App />).toJSON();
  expect(tree).toBeTruthy();
});

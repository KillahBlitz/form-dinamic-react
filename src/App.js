import Introduction from './components/Introduction';
import Services from './components/Services';
import NavbarMenu from './components/NavbarMenu';
import DynamicForm from './components/DynamicForm';

function App() {
  return (
    <div>
      <NavbarMenu />
      <Introduction />
      <Services />
      <DynamicForm />
    </div>
  );
}

export default App;

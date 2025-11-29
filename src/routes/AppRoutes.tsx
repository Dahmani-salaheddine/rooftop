import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from '../pages/Home';
import Menu from '../pages/Menu';
import Reservations from '../pages/Reservations';
import Gallery from '../pages/Gallery';
import Events from '../pages/Events';
import Contact from '../pages/Contact';

const AppRoutes: React.FC = () => {
    return (
        <Router>
            <Switch>
                <Route path="/" exact component={Home} />
                <Route path="/menu" component={Menu} />
                <Route path="/reservations" component={Reservations} />
                <Route path="/gallery" component={Gallery} />
                <Route path="/events" component={Events} />
                <Route path="/contact" component={Contact} />
            </Switch>
        </Router>
    );
};

export default AppRoutes;
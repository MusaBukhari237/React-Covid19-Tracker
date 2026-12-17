import React from 'react';

import { Cards, CountryPicker, Chart } from './components';
import { fetchData } from './api/';
import styles from './App.module.css';

import image from './images/logo.png';

class App extends React.Component {
  state = {
    data: {},
    country: '',
    unavailable: false,

  }


  componentDidMount() {
    this.handleCountryChange('');
  }

  handleCountryChange = async (country) => {
    const request = {};
    this.latestRequest = request;
    this.setState({ unavailable: false, data: {}, country });
    try {
      const data = await fetchData(country);
      if (this.latestRequest === request) {
        this.setState({ data });
      }
    } catch {
      if (this.latestRequest === request) {
        this.setState({ unavailable: true });
      }
    }
  };

  render() {
    const { data, country, unavailable } = this.state;

    return (
      <div className={styles.container}>
        <img className={styles.image} src={image} alt="COVID-19" />
        <h4>By Musa Bukhari</h4>
        {unavailable ? <p role="status">COVID-19 data is currently unavailable.</p> : <Cards data={data} />}
        <CountryPicker handleCountryChange={this.handleCountryChange} />
        <Chart data={data} country={country} /> 
      </div>
    );
  }
}

export default App;
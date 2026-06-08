const appModule = { listen: jest.fn() };

// Mock ./app to return our controlled app module
jest.mock('./app', () => appModule);

const originalLog = console.log;

describe('server entry point', () => {
  beforeEach(() => {
    // Reset all mocks and modules between tests
    jest.resetAllMocks();
    jest.resetModules();
    // Reset console.log to a fresh spy
    console.log = jest.fn();
    // Clear environment variable
    delete process.env.PORT;
  });

  afterAll(() => {
    // Restore console.log after all tests
    console.log = originalLog;
  });

  it('should call app.listen with the default port when process.env.PORT is not set', () => {
    // Because the module is executed on require, we just need to require it
    require('./server');

    expect(appModule.listen).toHaveBeenCalledTimes(1);
    expect(appModule.listen).toHaveBeenCalledWith(
      3000,
      expect.any(Function)
    );
  });

  it('should call app.listen with the PORT from environment when set', () => {
    // Set a custom port
    process.env.PORT = '8080';

    require('./server');

    expect(appModule.listen).toHaveBeenCalledTimes(1);
    expect(appModule.listen).toHaveBeenCalledWith(
      '8080',  // PORT is a string from process.env
      expect.any(Function)
    );
  });

  it('should log the correct startup message after listening', () => {
    process.env.PORT = '3001';
    
    require('./server');

    // Extract the callback passed to listen
    const listenCallback = appModule.listen.mock.calls[0][1];
    // Execute the callback
    listenCallback();

    expect(console.log).toHaveBeenCalledWith(
      'Health API server running on port 3001'
    );
  });
});
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Dashboard from './Dashboard'
import { afterEach, describe, expect, test, vi } from 'vitest'

describe('Dashboard component', () => {
  test('mock async returns miners and they\'re displayed in the table', async () => {
    const mockMiners = [
      {
        id: 101,
        name: "Test Miner Alpha",
        hashrate: 120,
        online: true,
        workers: 4,
      },
      {
        id: 102,
        name: "Test Miner Beta",
        hashrate: 85,
        online: false,
        workers: 2,
      },
    ];

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockMiners
    }));

    render(<Dashboard />);
    const minerAlpha = await screen.findByText("Test Miner Alpha");
    const minerBeta = await screen.findByText("Test Miner Beta");
    expect(minerAlpha).not.toBeNull();
    expect(minerBeta).not.toBeNull();
  });

  test('checking the "Show Online Only" checkbox filters offline workers', async () => {
    const mockMiners = [
      {
        id: 101,
        name: "Test Miner Alpha",
        hashrate: 120,
        online: true,
        workers: 4,
      },
      {
        id: 102,
        name: "Test Miner Beta",
        hashrate: 85,
        online: false,
        workers: 2,
      },
    ];

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockMiners
    }));

    render(<Dashboard />);
    const minerAlpha = await screen.findByText("Test Miner Alpha");
    const minerBeta = await screen.findByText("Test Miner Beta");
    expect(minerAlpha).not.toBeNull();
    expect(minerBeta).not.toBeNull();
    const checkboxElement = screen.getByRole('checkbox');
    fireEvent.click(checkboxElement);
    expect(screen.queryByText("Test Miner Alpha")).not.toBeNull();
    expect(screen.queryByText("Test Miner Beta")).toBeNull();
  })

  test('if fetch returns error, display error text element', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500
    }));

    render(<Dashboard />);
    const errorMessageElement = await screen.findByText("HTTP Error Status 500", { exact: false });
    expect(errorMessageElement).not.toBeNull();
    expect(screen.queryByText("No Miners Found")).toBeNull();
  })

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
})
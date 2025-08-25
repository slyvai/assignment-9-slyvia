import React from 'react';
import { Row, Col } from 'antd';

const GridBasic = () => {
    return (
        <div style={{ padding: '20px' }}>
            <Row gutter={16}>

                <Col span={6}>
                    <div style={{ background: '#f0f2f5', padding: '20px', borderRadius: '8px' }}>
                        <h2>Menu</h2>
                        <p>Home</p>
                        <p>Contact</p>
                        <p>About</p>
                    </div>
                </Col>

          
                <Col span={12}>
                    <div style={{ background: '#f0f2f5', padding: '20px', borderRadius: '8px' }}>
                        <h2> Untitled Blog</h2>
                        <p>Shadow Die Twice.</p>
                    </div>
                </Col>

      
                <Col span={6}>
                    <div style={{ background: '#f0f2f5', padding: '20px', borderRadius: '8px' }}>
                        <h2>Sidebar</h2>
                        <p>Related Links</p>
                        <p>Additional Information</p>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default GridBasic;
